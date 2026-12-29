import Link from "next/link";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import { CATEGORIES } from "@/lib/categories";
import Product from "@/models/Product";

export const instant = false;

export default async function ProductsPage({ searchParams }) {
  const { category } = await searchParams;
  await connection();
  await connectDB();

  const filter = CATEGORIES.includes(category) ? { category } : {};

  const products = await Product.find(filter).sort({ createdAt: -1 }).lean();

  return (
    <section className="mx-auto max-w-5xl p-4">
      <h1 className="text-2xl font-bold">
        {filter.category || "All products"}
      </h1>

      <div className="my-4 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((c) => (
          <Link
            key={c}
            href={
              c === "All"
                ? "/products"
                : `/products?category=${encodeURIComponent(c)}`
            }
            className={`rounded-full border px-4 py-1 ${
              c === (filter.category || "All")
                ? "bg-teal-800 text-white"
                : "border-stone-300"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      {products.length === 0 && (
        <p>Is category mein abhi koi product nahi hai.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Link
            key={p._id.toString()}
            href={`/products/${p._id}`}
            className="rounded-lg border border-stone-200 bg-white p-3"
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.name}
                className="h-44 w-full rounded object-cover"
              />
            )}

            <h2 className="mt-2 font-semibold">{p.name}</h2>
            <p>₹{p.monthlyRent} per month</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
