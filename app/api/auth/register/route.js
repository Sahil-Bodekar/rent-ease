import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { setSession } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req) {
  const { name, email, password } = await req.json();
  if (!name || !email || typeof password !== "string" || password.length < 8) {
    return Response.json({ error: "Name, email aur kam se kam 8 character ka password dein" }, { status: 400 });
  }
  await connectDB();
  try {
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    await setSession(user);
    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    if (err.code === 11000) {
      return Response.json({ error: "Ye email pehle se registered hai" }, { status: 409 });
    }
    console.error(err);
    return Response.json({ error: "Account nahi ban paya, dobara try karein" }, { status: 500 });
  }
}
