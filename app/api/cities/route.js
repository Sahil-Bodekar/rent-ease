import { getUser } from "@/lib/auth";
import { getCities } from "@/lib/cities";
import City from "@/models/City";

export async function GET() {
  return Response.json(await getCities());
}

async function change(req, action) {
  const user = await getUser();
  if (user?.role !== "admin") return Response.json({ error: "Sirf admin" }, { status: 403 });
  const name = String((await req.json()).name || "").trim();
  if (!name) return Response.json({ error: "City ka naam likhein" }, { status: 400 });
  await getCities();
  try {
    await action(name);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "City pehle se maujood hai" }, { status: 409 });
  }
}

export const POST = (req) => change(req, (name) => City.create({ name }));
export const DELETE = (req) => change(req, (name) => City.deleteOne({ name }));
