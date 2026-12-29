import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { dateFromToday } from "@/lib/delivery";
import { getCities } from "@/lib/cities";
import Order from "@/models/Order";
import Product from "@/models/Product";

const fail = (error, status = 400) => Response.json({ error }, { status });

export async function POST(req) {
  const user = await getUser();
  if (!user) return fail("Pehle log in karein", 401);

  const { items, address, city, pincode, phone, deliveryDate } = await req.json();
  if (!Array.isArray(items) || items.length === 0) return fail("Cart khali hai");
  if (!(await getCities()).includes(city)) return fail("Is city mein delivery nahi hai");
  if (!(deliveryDate >= dateFromToday(1) && deliveryDate <= dateFromToday(30))) {
    return fail("Delivery date kal se 30 din ke andar chunein");
  }

  await connectDB();
  const reserved = [];
  const release = () =>
    Promise.all(reserved.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: 1 } })));

  try {
    for (const { productId, tenure } of items) {
      // Price database se lete hain, stock ek hi step mein check aur kam hota hai
      const p = await Product.findOneAndUpdate(
        { _id: productId, stock: { $gt: 0 }, tenures: Number(tenure) },
        { $inc: { stock: -1 } }
      );
      if (!p) {
        await release();
        return fail("Koi product out of stock ya unavailable hai, cart check karein", 409);
      }
      reserved.push({ product: p._id, name: p.name, monthlyRent: p.monthlyRent, deposit: p.deposit, tenure: Number(tenure) });
    }
    await Order.create({ user: user.id, items: reserved, address, city, pincode, phone, deliveryDate });
    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error(err);
    await release();
    return fail("Order nahi ho paya, details check karein");
  }
}
