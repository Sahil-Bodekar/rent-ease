import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Maintenance from "@/models/Maintenance";
import OrderCard from "@/components/OrderCard";

async function OrdersContent() {
  const user = await getUser();

  if (!user) redirect("/login");

  await connectDB();

  const orders = await Order.find({ user: user.id })
    .sort({ createdAt: -1 })
    .lean();

  const requests = await Maintenance.find({ user: user.id })
    .sort({ createdAt: -1 })
    .lean();

  const done = (o) => o.items.every((i) => i.status === "Returned");

  return (
    <section className="mx-auto max-w-2xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">My rentals</h1>

      {orders
        .filter((o) => !done(o))
        .map((o) => (
          <OrderCard
            key={o._id.toString()}
            order={JSON.parse(JSON.stringify(o))}
          />
        ))}

      <h2 className="text-xl font-bold">Rental history</h2>

      {orders.filter(done).map((o) => (
        <OrderCard
          key={o._id.toString()}
          order={JSON.parse(JSON.stringify(o))}
        />
      ))}

      <h2 className="text-xl font-bold">Maintenance requests</h2>

      {requests.map((r) => (
        <p key={r._id.toString()}>
          {r.itemName}: {r.issue} ({r.status})
        </p>
      ))}
    </section>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading orders...</p>}>
      <OrdersContent />
    </Suspense>
  );
}
