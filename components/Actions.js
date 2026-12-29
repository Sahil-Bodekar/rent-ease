"use client";
import { useRouter } from "next/navigation";

export default function Actions({ orderId, itemId, status, admin }) {
  const router = useRouter();
  const btn = "rounded border border-teal-800 px-3 py-1 text-teal-800";

  async function send(url, method, body) {
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) alert((await res.json().catch(() => ({}))).error || "Kuch galat ho gaya");
    router.refresh();
  }
  const item = (body) => send(`/api/orders/${orderId}/items/${itemId}`, "PATCH", body);

  function markReturned() {
    const damageNote = prompt("Damage note (nahi hai to khali chhodein)");
    if (damageNote === null) return;
    const damageCharge = damageNote ? prompt("Damage charge (₹)") : 0;
    item({ action: "returned", damageNote, damageCharge });
  }

  function maintenance() {
    const issue = prompt("Kya problem hai?");
    if (issue) send("/api/maintenance", "POST", { itemId, issue });
  }

  return (
    <div className="my-2 flex flex-wrap gap-2">
      {admin && status === "Scheduled" && <button className={btn} onClick={() => item({ action: "deliver" })}>Mark delivered</button>}
      {admin && status === "Return requested" && <button className={btn} onClick={markReturned}>Mark picked up</button>}
      {!admin && status === "Active" && (
        <>
          <button className={btn} onClick={() => item({ action: "extend", months: 3 })}>Extend 3 months</button>
          <button className={btn} onClick={() => confirm("Return request bhejein?") && item({ action: "return" })}>Return</button>
          <button className={btn} onClick={maintenance}>Request maintenance</button>
        </>
      )}
    </div>
  );
}
