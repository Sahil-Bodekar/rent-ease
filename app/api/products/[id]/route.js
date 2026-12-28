import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Product from "@/models/Product";

export async function PUT(req, { params }) {
  const user = await getUser();
  if (user?.role !== "admin") return Response.json({ error: "Sirf admin" }, { status: 403 });
  const { id } = await params;
  await connectDB();
  try {
    const product = await Product.findByIdAndUpdate(id, await req.json(), {
      returnDocument: "after",
      runValidators: true,
    });
    if (!product) return Response.json({ error: "Product nahi mila" }, { status: 404 });
    return Response.json(product);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(req, { params }) {
  const user = await getUser();
  if (user?.role !== "admin") return Response.json({ error: "Sirf admin" }, { status: 403 });
  const { id } = await params;
  await connectDB();
  await Product.findByIdAndDelete(id);
  return Response.json({ ok: true });
}
