"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getCart, saveCart } from "@/lib/cart";

export default function AddToCart({ product }) {
  const router = useRouter();
  const [tenure, setTenure] = useState(product.tenures[0]);

  function add() {
    const others = getCart().filter((i) => i.productId !== product.productId);
    saveCart([...others, { ...product, tenure }]);
    router.push("/cart");
  }

  return (
    <div className="flex gap-3">
      <select value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="rounded-md border border-stone-300 p-2">
        {product.tenures.map((t) => <option key={t} value={t}>{t} months</option>)}
      </select>
      <button onClick={add} className="rounded-md bg-teal-800 px-5 py-2 text-white">Add to cart</button>
    </div>
  );
}
