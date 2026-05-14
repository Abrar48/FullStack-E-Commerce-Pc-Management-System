"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      await axios.post("http://localhost:3000/auth/customer/register", {
        username: e.target.username.value,
        fullName: e.target.fullName.value,
        password: e.target.password.value,
        gender: e.target.gender.value,
        customerType: e.target.customerType.value,
      });

      router.push("/login");
    } catch {
      setMsg("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-cyan-500 selection:text-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8 text-cyan-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12h1.5m-1.5 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
            <span className="text-xl font-bold tracking-wider">
              PC<span className="text-cyan-400">STORE</span>
            </span>
          </Link>

          {/* Right Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2 text-sm font-semibold bg-slate-800 hover:bg-slate-700 rounded-full transition border border-slate-700"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 flex items-center justify-center px-4 py-14 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="w-full max-w-xl">
          {/* Top Text */}
          <div className="text-center mb-8">
            <div className="inline-block px-3 py-1 rounded-full bg-slate-700/50 border border-slate-600 text-xs text-cyan-300 tracking-widest uppercase mb-3">
              Customer Account
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-300">
              Create Your Account
            </h1>

            <p className="text-slate-400 text-sm md:text-base mt-2">
              Join PCSTORE to shop next-gen hardware with ease.
            </p>
          </div>

          {/* Form Card */}
          <div className="rounded-2xl bg-slate-800/60 border border-slate-700 shadow-xl backdrop-blur-md p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="text-sm text-slate-300">Email</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your email"
                  required
                  className="mt-1 w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition"
                />
              </div>

              {/* Full name */}
              <div>
                <label className="text-sm text-slate-300">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  required
                  className="mt-1 w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-slate-300">Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  required
                  className="mt-1 w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition"
                />
              </div>

              {/* Gender */}
              <div className="pt-2">
                <p className="text-sm text-slate-300 mb-2">
                  <strong>Gender</strong>
                </p>

                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl bg-slate-900/50 border border-slate-700 hover:border-cyan-400/60 transition">
                    <input
                      type="radio"
                      name="gender"
                      value="Male"
                      required
                      className="accent-cyan-400"
                    />
                    <span className="text-sm text-slate-200">Male</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl bg-slate-900/50 border border-slate-700 hover:border-cyan-400/60 transition">
                    <input
                      type="radio"
                      name="gender"
                      value="Female"
                      required
                      className="accent-cyan-400"
                    />
                    <span className="text-sm text-slate-200">Female</span>
                  </label>
                </div>
              </div>

              {/* Customer Type */}
              <div className="pt-1">
                <label className="text-sm text-slate-300">Customer Type</label>
                <select
                  name="customerType"
                  required
                  defaultValue="Regular"
                  className="mt-1 w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition"
                >
                  <option value="Regular">Regular</option>
                  <option value="Premium">Premium</option>
                  <option value="VIP">VIP</option>
                </select>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-bold text-slate-900 bg-cyan-400 rounded-xl hover:bg-cyan-300 transition transform hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100 shadow-[0_0_20px_rgba(34,211,238,0.35)]"
              >
                {loading ? "Creating Account..." : "Register"}
                {!loading && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-5 h-5 ml-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                )}
              </button>

              {/* Message */}
              {msg && (
                <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mt-2">
                  {msg}
                </p>
              )}

              {/* Footer Links */}
              <p className="text-center text-sm text-slate-400 pt-3">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-cyan-300 hover:text-cyan-200 font-semibold"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>

          {/* Bottom note */}
          <p className="text-center text-xs text-slate-500 mt-6">
            By creating an account, you agree to our terms & privacy policy.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center bg-slate-900">
        <p className="text-slate-600 text-sm">© 2026, Group 11.</p>
      </footer>
    </div>
  );
}
