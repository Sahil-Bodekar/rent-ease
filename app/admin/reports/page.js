import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getCities } from "@/lib/cities";
import Order from "@/models/Order";
import User from "@/models/User";
import Product from "@/models/Product";
import Maintenance from "@/models/Maintenance";
import CityManager from "@/components/CityManager";

export default async function ReportsPage() {
  const user = await getUser();
  if (user?.role !== "admin") redirect("/");
  const cities = await getCities();
  const [orders, users, lowStock, openRequests] = await Promise.all([
    Order.find().lean(),
    User.find().sort({ createdAt: -1 }).lean(),
    Product.find({ stock: { $lte: 1 } }).lean(),
    Maintenance.countDocuments({ status: { $ne: "Resolved" } }),
  ]);
  const items = orders.flatMap((o) => o.items);
  const active = items.filter((i) => ["Active", "Return requested"].includes(i.status));
  const stats = [
    ["Total orders", orders.length],
    ["Active rentals", active.length],
    ["Monthly rent (active)", `₹${active.reduce((s, i) => s + i.monthlyRent, 0)}`],
    ["Open maintenance", openRequests],
    ["Damage charges", `₹${items.reduce((s, i) => s + (i.damageCharge || 0), 0)}`],
    ["Users", users.length],
  ];

  return (
    <section className="mx-auto max-w-2xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Reports</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-stone-200 bg-white p-3">
            <p className="text-sm text-stone-600">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-bold">Low stock</h2>
      {lowStock.map((p) => <p key={p._id.toString()}>{p.name}: {p.stock} left</p>)}
      <h2 className="text-xl font-bold">Users</h2>
      {users.map((u) => <p key={u._id.toString()} className="break-all">{u.name}, {u.email} ({u.role})</p>)}
      <h2 className="text-xl font-bold">Service cities</h2>
      <CityManager cities={cities} />
    </section>
  );
}
