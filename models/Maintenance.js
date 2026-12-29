import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
    itemName: String,
    issue: { type: String, required: true, trim: true },
    status: { type: String, enum: ["Open", "In progress", "Resolved"], default: "Open" },
    resolvedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.models.Maintenance || mongoose.model("Maintenance", schema);
