import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export default async function ProductPage({ params }) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();
  await connectDB();
  const p = await Product.findById(id).lean();
  if (!p) notFound();

  return (
    <section className="mx-auto grid max-w-4xl gap-6 p-4 md:grid-cols-2">
      {p.image && <img src={p.image} alt={p.name} className="w-full rounded-lg" />}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">{p.name}</h1>
        <p className="text-stone-600">{p.description}</p>
        <p className="text-2xl">₹{p.monthlyRent} per month</p>
        <p>Security deposit: ₹{p.deposit}</p>
        <p>Tenure options: {p.tenures.join(", ")} months</p>
        <p>{p.stock > 0 ? `${p.stock} available` : "Out of stock"}</p>
      </div>
    </section>
  );
}
