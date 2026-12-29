import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Maintenance from "@/models/Maintenance";
import "@/models/User";
import OrderCard from "@/components/OrderCard";
import MaintenanceStatus from "@/components/MaintenanceStatus";

async function ReportsContent() {
  const user = await getUser();

  if (user?.role !== "admin") redirect("/");

  await connectDB();

  const orders = await Order.find()
    .populate("user", "name")
    .sort({ createdAt: -1 })
    .lean();

  const requests = await Maintenance.find().sort({ createdAt: -1 }).lean();

  return (
    <section className="mx-auto max-w-2xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Admin dashboard</h1>

      <Link href="/admin/products" className="text-teal-800 underline">
        Manage products
      </Link>

      <Link href="/admin/reports" className="ml-4 text-teal-800 underline">
        Reports, users and cities
      </Link>

      <h2 className="text-xl font-bold">Orders, delivery and pickup</h2>

      {orders.map((o) => (
        <OrderCard key={o._id.toString()} order={o} admin />
      ))}

      <h2 className="text-xl font-bold">Maintenance requests</h2>

      {requests.map((r) => (
        <div key={r._id.toString()} className="flex justify-between gap-3">
          <span>
            {r.itemName}: {r.issue}
          </span>

          <MaintenanceStatus id={r._id.toString()} status={r.status} />
        </div>
      ))}
    </section>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading reports...</p>}>
      <ReportsContent />
    </Suspense>
  );
}
