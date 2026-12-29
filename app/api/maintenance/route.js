import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Order from "@/models/Order";
import Maintenance from "@/models/Maintenance";

export async function POST(req) {
  const user = await getUser();
  if (!user) return Response.json({ error: "Log in karein" }, { status: 401 });
  const { itemId, issue } = await req.json();
  if (!isValidObjectId(itemId) || !String(issue || "").trim()) {
    return Response.json({ error: "Problem likhein" }, { status: 400 });
  }
  await connectDB();
  const order = await Order.findOne({ user: user.id, items: { $elemMatch: { _id: itemId, status: "Active" } } });
  if (!order) return Response.json({ error: "Active rental nahi mila" }, { status: 404 });
  await Maintenance.create({ user: user.id, itemId, itemName: order.items.id(itemId).name, issue: String(issue) });
  return Response.json({ ok: true }, { status: 201 });
}
