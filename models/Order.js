import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name: String,
  monthlyRent: Number,
  deposit: Number,
  tenure: Number,
  status: { type: String, enum: ["Scheduled", "Active", "Return requested", "Returned"], default: "Scheduled" },
  endDate: Date,
  damageNote: String,
  damageCharge: { type: Number, default: 0, min: 0 },
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [itemSchema],
    address: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true, match: /^\d{6}$/ },
    phone: { type: String, required: true, match: /^\d{10}$/ },
    deliveryDate: { type: String, required: true },
    payment: { type: String, default: "Cash on Delivery" },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
