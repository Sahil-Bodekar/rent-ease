import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connection } from "next/server";

// Login ke baad token ko secure cookie mein rakhta hai
export async function setSession(user) {
  const token = jwt.sign(
    {
      id: user._id.toString(),
      name: user.name,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );

  (await cookies()).set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

// Logged in user deta hai, warna null

export async function getUser() {
  await connection();

  const token = (await cookies()).get("token")?.value;

  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
}
