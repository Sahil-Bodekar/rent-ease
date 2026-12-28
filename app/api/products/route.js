import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Product from "@/models/Product";

export async function GET() {
  await connectDB();
  return Response.json(await Product.find().sort({ createdAt: -1 }));
}

export async function POST(req) {
  const user = await getUser();
  if (user?.role !== "admin") return Response.json({ error: "Sirf admin" }, { status: 403 });
  await connectDB();
  try {
    return Response.json(await Product.create(await req.json()), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
