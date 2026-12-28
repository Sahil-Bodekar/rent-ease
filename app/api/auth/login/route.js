import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { setSession } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req) {
  const { email, password } = await req.json();
  await connectDB();
  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select("+password");
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return Response.json({ error: "Email ya password galat hai" }, { status: 401 });
  }
  await setSession(user);
  return Response.json({ ok: true });
}
