"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Profile = {
  id: number;
  username: string;
  fullName: string;
  isActive: boolean;
};

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const loadProfile = async () => {
      try {
        setError("");

        const res = await axios.get("http://localhost:3000/customers/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // backend returns { success, message, data }
        if (res.data?.success && res.data?.data) {
          setProfile(res.data.data);
        } else {
          setProfile(null);
          setError(res.data?.message || "Profile not found");
        }
      } catch (err: any) {
        setProfile(null);
        setError("Failed to load profile. Token invalid or server error.");
        localStorage.removeItem("token");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-wider">
            PC<span className="text-cyan-400">STORE</span>
          </Link>

          <button
            onClick={handleLogout}
            className="px-5 py-2 text-sm font-bold bg-red-600 hover:bg-red-500 rounded-xl transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-extrabold mb-2">Dashboard</h1>

        {loading && <p className="text-slate-400 mt-4">Loading profile...</p>}

        {!loading && error && (
          <p className="text-red-400 mt-4 font-semibold">{error}</p>
        )}

        {!loading && profile && (
          <div className="rounded-2xl bg-slate-800/60 border border-slate-700 shadow-xl backdrop-blur-md p-6 mt-6">
            <h2 className="text-xl font-bold text-cyan-300 mb-4">
              Profile Info (From Database)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-200">
              <p>
                <span className="text-slate-400">ID:</span> {profile.id}
              </p>
              <p>
                <span className="text-slate-400">Username:</span>{" "}
                {profile.username}
              </p>
              <p>
                <span className="text-slate-400">Full Name:</span>{" "}
                {profile.fullName}
              </p>
              <p>
                <span className="text-slate-400">Active:</span>{" "}
                {profile.isActive ? "true" : "false"}
              </p>
            </div>
          </div>
        )}

        {/* Dynamic Routing Buttons */}
        <div className="rounded-2xl bg-slate-800/60 border border-slate-700 shadow-xl backdrop-blur-md p-6 mt-10">
          <h2 className="text-xl font-bold text-cyan-300 mb-2">
            Test Dynamic Routing
          </h2>

          <p className="text-slate-400 mb-4">
            Route:{" "}
            <span className="text-cyan-300 font-semibold">/products/[id]</span>
          </p>

          <div className="flex gap-3 flex-wrap">
            <Link
              href="/products/1"
              className="px-5 py-2 rounded-xl bg-cyan-400 text-slate-900 font-bold hover:bg-cyan-300 transition"
            >
              Product 1
            </Link>

            <Link
              href="/products/2"
              className="px-5 py-2 rounded-xl bg-cyan-400 text-slate-900 font-bold hover:bg-cyan-300 transition"
            >
              Product 2
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
