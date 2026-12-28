import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "RentEase",
  description: "Furniture and appliances on monthly rent",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-900">
        <Suspense
          fallback={<nav className="h-16 bg-white border-b border-stone-200" />}
        >
          <Navbar />
        </Suspense>
        <main>{children}</main>
      </body>
    </html>
  );
}
