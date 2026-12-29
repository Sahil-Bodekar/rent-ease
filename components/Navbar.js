import Link from "next/link";
import { getUser } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const user = await getUser();
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-teal-900 p-4 text-white">
      <Link href="/" className="text-xl font-bold">
        RentEase
      </Link>
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
        {user?.role === "admin" && <Link href="/admin">Admin</Link>}
        {user ? (
          <>
            <Link href="/orders">My rentals</Link>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
