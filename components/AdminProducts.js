"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, TENURES } from "@/lib/categories";

const FIELDS = [
  ["name", "Product name", "text"],
  ["description", "Description", "text"],
  ["image", "Image URL", "url"],
  ["monthlyRent", "Monthly rent (₹)", "number"],
  ["deposit", "Security deposit (₹)", "number"],
  ["stock", "Stock", "number"],
];

export default function AdminProducts({ products }) {
  const router = useRouter();
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const input = "w-full rounded-md border border-stone-300 p-2";

  async function save(e) {
    e.preventDefault();
    setError("");
    const form = e.target;
    const data = new FormData(form);
    const body = { ...Object.fromEntries(data), tenures: data.getAll("tenures").map(Number) };
    if (body.tenures.length === 0) return setError("Kam se kam ek tenure chunein");
    const res = await fetch(editing ? `/api/products/${editing._id}` : "/api/products", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) return setError((await res.json()).error);
    form.reset();
    setEditing(null);
    router.refresh();
  }

  async function remove(id) {
    if (!window.confirm("Product delete karein?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (editing?._id === id) setEditing(null);
    router.refresh();
  }

  return (
    <section className="mx-auto max-w-2xl p-4">
      <h1 className="text-2xl font-bold">{editing ? "Edit product" : "Add product"}</h1>
      <form key={editing?._id || "new"} onSubmit={save} className="mt-4 space-y-3">
        {FIELDS.map(([name, label, type]) => (
          <label key={name} className="block">
            {label}
            <input name={name} type={type} min={type === "number" ? 0 : undefined}
              required={!["description", "image"].includes(name)}
              defaultValue={editing?.[name] ?? ""} className={input} />
          </label>
        ))}
        <label className="block">
          Category
          <select name="category" defaultValue={editing?.category} className={input}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <div className="flex gap-4">
          {TENURES.map((t) => (
            <label key={t}>
              <input type="checkbox" name="tenures" value={t} defaultChecked={editing ? editing.tenures.includes(t) : true} /> {t} months
            </label>
          ))}
        </div>
        {error && <p className="text-red-700">{error}</p>}
        <button className="rounded-md bg-teal-800 px-5 py-2 text-white">{editing ? "Save changes" : "Add product"}</button>
        {editing && <button type="button" onClick={() => setEditing(null)} className="ml-3 underline">Cancel</button>}
      </form>

      <ul className="mt-8 divide-y divide-stone-200">
        {products.map((p) => (
          <li key={p._id} className="flex justify-between gap-3 py-3">
            <span>{p.name} (₹{p.monthlyRent}, stock {p.stock})</span>
            <span className="flex gap-3">
              <button onClick={() => { setEditing(p); window.scrollTo(0, 0); }} className="underline">Edit</button>
              <button onClick={() => remove(p._id)} className="text-red-700 underline">Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
