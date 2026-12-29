import Actions from "./Actions";

export default function OrderCard({ order, admin }) {
  const id = order._id.toString();

  return (
    <div className="rounded-lg border border-stone-200 bg-white p-4">
      <p className="font-semibold">
        Delivery: {order.deliveryDate}, {order.city}
      </p>

      {admin && (
        <p>
          {order.user?.name}, {order.phone}, {order.address}, {order.pincode}
        </p>
      )}

      {order.items.map((i) => (
        <div
          key={i._id.toString()}
          className="mt-3 border-t border-stone-100 pt-2"
        >
          <p>
            {i.name}, {i.tenure} months, ₹{i.monthlyRent}/month ({i.status})
          </p>

          {i.endDate && (
            <p className="text-sm text-stone-600">
              Tenure ends: {new Date(i.endDate).toLocaleDateString("en-IN")}
            </p>
          )}

          {i.damageNote && (
            <p className="text-sm text-red-700">
              Damage: {i.damageNote} (₹{i.damageCharge})
            </p>
          )}

          <Actions
            orderId={id}
            itemId={i._id.toString()}
            status={i.status}
            admin={admin}
          />
        </div>
      ))}
    </div>
  );
}
