import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { TENURES } from "@/lib/categories";
import Order from "@/models/Order";
import Product from "@/models/Product";

const fail = (error, status = 400) => Response.json({ error }, { status });
const addMonths = (date, m) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + m);
  return d;
};

export async function PATCH(req, { params }) {
  const user = await getUser();
  if (!user) return fail("Log in karein", 401);
  const { id, itemId } = await params;
  if (!isValidObjectId(id) || !isValidObjectId(itemId)) return fail("Galat id");
  const { action, months, damageNote, damageCharge } = await req.json();

  await connectDB();
  const isAdmin = user.role === "admin";
  const order = await Order.findOne(isAdmin ? { _id: id } : { _id: id, user: user.id });
  const item = order?.items.id(itemId);
  if (!item) return fail("Order nahi mila", 404);

  let from, set;
  if (action === "return") {
    from = "Active";
    set = { status: "Return requested" };
  } else if (action === "extend" && TENURES.includes(Number(months))) {
    from = "Active";
    set = { tenure: item.tenure + Number(months), endDate: addMonths(item.endDate, Number(months)) };
  } else if (action === "deliver" && isAdmin) {
    from = "Scheduled";
    set = { status: "Active", endDate: addMonths(new Date(), item.tenure) };
  } else if (action === "returned" && isAdmin) {
    from = "Return requested";
    set = { status: "Returned", damageNote: String(damageNote || ""), damageCharge: Math.max(0, Number(damageCharge) || 0) };
  } else {
    return fail("Ye action allowed nahi hai");
  }

  // Status match hone par hi update, taaki stock do baar na badhe
  const result = await Order.updateOne(
    { _id: id, items: { $elemMatch: { _id: itemId, status: from } } },
    { $set: Object.fromEntries(Object.entries(set).map(([k, v]) => [`items.$.${k}`, v])) }
  );
  if (!result.modifiedCount) return fail("Item ka status badal chuka hai, page refresh karein", 409);
  if (action === "returned") await Product.updateOne({ _id: item.product }, { $inc: { stock: 1 } });
  return Response.json({ ok: true });
}
