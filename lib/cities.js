import { connectDB } from "@/lib/db";
import { CITIES } from "@/lib/delivery";
import City from "@/models/City";

export async function getCities() {
  await connectDB();
  // Pehli baar default cities database mein daal do
  if ((await City.countDocuments()) === 0) {
    await City.insertMany(CITIES.map((name) => ({ name })), { ordered: false }).catch(() => {});
  }
  return (await City.find().sort({ name: 1 }).lean()).map((c) => c.name);
}
