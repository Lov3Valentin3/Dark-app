"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SnowAnimation from "@/components/SnowAnimation";
import TwinkleLights from "@/components/TwinkleLights";

export default function ParentRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/parent/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        router.push("/parent/dashboard");
      } else {
        setError(data.error || "Registration failed");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 relative">
      <SnowAnimation />
      <div className="fixed top-0 left-0 right-0 z-40"><TwinkleLights /></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🎅</div>
          <h1 className="text-3xl font-bold north-pole-title">Parent Registration</h1>
          <p className="text-gray-400 mt-2">Create an account to manage your child&apos;s magic</p>
        </div>

        <div className="christmas-card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-yellow-300 text-sm mb-1">First Name</label>
                <input
                  type="text"
                  className="christmas-input"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-yellow-300 text-sm mb-1">Last Name</label>
                <input
                  type="text"
                  className="christmas-input"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-yellow-300 text-sm mb-1">Email Address</label>
              <input
                type="email"
                className="christmas-input"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-yellow-300 text-sm mb-1">Password</label>
              <input
                type="password"
                className="christmas-input"
                placeholder="Create a password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                minLength={6}
              />
            </div>
            <div>
              <label className="block text-yellow-300 text-sm mb-1">Confirm Password</label>
              <input
                type="password"
                className="christmas-input"
                placeholder="Confirm password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                required
              />
            </div>

            {error && (
              <div className="bg-red-900/50 border border-red-500 rounded-lg px-4 py-3 text-red-300 text-sm">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-christmas w-full py-3 text-lg mt-2"
              disabled={loading}
            >
              {loading ? "Creating Account... ✨" : "🎄 Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center text-gray-400 text-sm">
            Already have an account?{" "}
            <Link href="/parent/login" className="text-yellow-400 hover:text-yellow-300">
              Sign In
            </Link>
          </div>
          <div className="mt-2 text-center">
            <Link href="/" className="text-gray-500 text-xs hover:text-gray-300">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
