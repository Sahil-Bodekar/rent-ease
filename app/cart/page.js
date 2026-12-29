"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCart, saveCart } from "@/lib/cart";
import { dateFromToday } from "@/lib/delivery";

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    setItems(getCart());
    fetch("/api/cities")
      .then((r) => r.json())
      .then(setCities);
  }, []);

  function remove(id) {
    const next = items.filter((i) => i.productId !== id);
    saveCart(next);
    setItems(next);
  }

  async function checkout(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...Object.fromEntries(new FormData(e.target)),
        items,
      }),
    });
    setBusy(false);
    if (res.status === 401) return router.push("/login");
    if (!res.ok)
      return setError(
        (await res.json().catch(() => ({}))).error || "Order nahi ho paya",
      );
    saveCart([]);
    router.push("/orders");
  }

  const rent = items.reduce((s, i) => s + i.monthlyRent, 0);
  const deposit = items.reduce((s, i) => s + i.deposit, 0);
  const input = "w-full rounded-md border border-stone-300 p-2";

  if (items.length === 0)
    return (
      <p className="p-6">
        our cart is empty. Browse our products to add items..
      </p>
    );

  return (
    <section className="mx-auto max-w-xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Cart</h1>
      {items.map((i) => (
        <div
          key={i.productId}
          className="flex justify-between border-b border-stone-200 py-2"
        >
          <span>
            {i.name}, {i.tenure} months, ₹{i.monthlyRent}/month
          </span>
          <button
            onClick={() => remove(i.productId)}
            className="text-red-700 underline"
          >
            Remove
          </button>
        </div>
      ))}
      <p>Monthly rent: ₹{rent}</p>
      <p>Refundable deposit: ₹{deposit}</p>
      <p className="font-bold">
        Payment will be collected at the time of delivery. ₹{rent + deposit}
      </p>

      <form onSubmit={checkout} className="space-y-3">
        <textarea
          name="address"
          placeholder="Full address"
          required
          className={input}
        />
        <select name="city" required className={input}>
          {cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          name="pincode"
          placeholder="Pincode (6 digits)"
          pattern="\d{6}"
          required
          className={input}
        />
        <input
          name="phone"
          placeholder="Mobile number (10 digits)"
          pattern="\d{10}"
          required
          className={input}
        />
        <label className="block">
          Delivery date
          <input
            name="deliveryDate"
            type="date"
            min={dateFromToday(1)}
            max={dateFromToday(30)}
            required
            className={input}
          />
        </label>
        {error && <p className="text-red-700">{error}</p>}
        <button
          disabled={busy}
          className="w-full rounded-md bg-teal-800 p-3 text-white disabled:opacity-50"
        >
          {busy ? "Placing order..." : "Place order (Cash on Delivery)"}
        </button>
      </form>
    </section>
  );
}
