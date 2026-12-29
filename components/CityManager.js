"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CityManager({ cities }) {
  const router = useRouter();
  const [name, setName] = useState("");

  async function send(method, city) {
    const res = await fetch("/api/cities", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: city }),
    });
    if (!res.ok) return alert((await res.json()).error);
    setName("");
    router.refresh();
  }

  return (
    <div className="space-y-2">
      {cities.map((c) => (
        <p key={c} className="flex justify-between">
          {c}
          <button onClick={() => confirm(`${c} hatayein?`) && send("DELETE", c)} className="text-red-700 underline">Remove</button>
        </p>
      ))}
      <div className="flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New city" className="rounded-md border border-stone-300 p-2" />
        <button onClick={() => send("POST", name)} className="rounded-md bg-teal-800 px-4 text-white">Add</button>
      </div>
    </div>
  );
}
