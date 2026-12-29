"use client";
import { useRouter } from "next/navigation";

export default function MaintenanceStatus({ id, status }) {
  const router = useRouter();
  async function change(e) {
    await fetch(`/api/maintenance/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: e.target.value }),
    });
    router.refresh();
  }
  return (
    <select value={status} onChange={change} className="rounded border border-stone-300 p-1">
      {["Open", "In progress", "Resolved"].map((s) => <option key={s}>{s}</option>)}
    </select>
  );
}
