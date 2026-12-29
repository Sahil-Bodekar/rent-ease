"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong try again");
        return;
      }
      router.push("/");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const input = "w-full rounded-md border border-stone-300 p-3";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 max-w-sm space-y-4 p-4"
    >
      <h1 className="text-2xl font-bold">
        {isRegister ? "Create account" : "Log in"}
      </h1>
      {isRegister && (
        <input name="name" placeholder="Full name" required className={input} />
      )}
      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className={input}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        minLength={isRegister ? 8 : undefined}
        className={input}
      />
      {error && <p className="text-red-700">{error}</p>}
      <button
        disabled={busy}
        className="w-full rounded-md bg-teal-800 p-3 text-white disabled:opacity-50"
      >
        {busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}
      </button>
      <Link
        href={isRegister ? "/login" : "/register"}
        className="block text-teal-800 underline"
      >
        {isRegister
          ? "Already have an account? Log in"
          : "New here? Create account"}
      </Link>
    </form>
  );
}
