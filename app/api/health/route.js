import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    await connectDB();

    return Response.json({
      status: "Database connected successfully",
    });
  } catch (error) {
    return Response.json(
      {
        status: "Database connection failed",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
