import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

const STEPS = [
  [
    "Choose",
    "Pick your furniture or appliance and a tenure of 3, 6 or 12 months.",
  ],
  ["Schedule", "Select a delivery date and pay cash on delivery."],
  ["Relax", "Request maintenance, extend or return from My rentals."],
];

export default function Home() {
  return (
    <>
      <section className="bg-teal-800 px-4 py-14 text-white sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h1 className="max-w-2xl text-3xl font-bold sm:text-5xl">
            Set up your home without buying everything
          </h1>
          <p className="mt-4 max-w-xl text-lg text-teal-50">
            Rent furniture and appliances month by month, with a refundable
            deposit.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-md bg-amber-300 px-6 py-3 font-semibold text-stone-900"
          >
            Browse products
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-bold">Shop by category</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/products?category=${encodeURIComponent(c)}`}
              className="rounded-lg border border-stone-200 bg-white p-6 text-center font-semibold hover:border-teal-800"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="border-t-4 border-teal-800 pt-3">
              <p className="font-semibold">
                {i + 1}. {title}
              </p>
              <p className="text-stone-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
