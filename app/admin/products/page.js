import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import AdminProducts from "@/components/AdminProducts";

export const instant = false;

export default async function Page() {
  const user = await getUser();
  if (user?.role !== "admin") redirect("/");
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  return <AdminProducts products={JSON.parse(JSON.stringify(products))} />;
}
