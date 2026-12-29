import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Maintenance from "@/models/Maintenance";

export async function PATCH(req, { params }) {
  const user = await getUser();
  if (user?.role !== "admin") return Response.json({ error: "Sirf admin" }, { status: 403 });
  const { id } = await params;
  const { status } = await req.json();
  await connectDB();
  try {
    await Maintenance.findByIdAndUpdate(id, { status, resolvedAt: status === "Resolved" ? new Date() : null }, { runValidators: true });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Update nahi hua" }, { status: 400 });
  }
}
