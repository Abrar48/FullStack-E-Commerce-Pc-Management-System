"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";

type Order = {
  id: number;
  productName: string;
  quantity: number;
  customerId: number;
};

export default function OrderDetailsPage() {
  const params = useParams();
  const id = Number(params.id);

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    const loadOrder = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/customers/orders/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data?.success && res.data?.data) {
          setOrder(res.data.data);
        } else {
          setOrder(null);
        }
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="text-cyan-300 font-semibold">
          ← Back to Dashboard
        </Link>

        <h1 className="text-3xl font-extrabold mt-6">Order Details</h1>

        {loading && (
          <p className="text-slate-400 mt-4">Loading order...</p>
        )}

        {!loading && !order && (
          <p className="text-red-400 mt-4">Order not found</p>
        )}

        {!loading && order && (
          <div className="rounded-2xl bg-slate-800/60 border border-slate-700 shadow-xl backdrop-blur-md p-6 mt-6">
            <h2 className="text-2xl font-bold text-cyan-300">
              Order #{order.id}
            </h2>

            <p className="text-slate-300 mt-2">
              <span className="text-slate-400">Product Name:</span>{" "}
              {order.productName}
            </p>

            <p className="text-slate-300 mt-2">
              <span className="text-slate-400">Quantity:</span> {order.quantity}
            </p>

            <p className="text-slate-300 mt-2">
              <span className="text-slate-400">Customer ID:</span>{" "}
              {order.customerId}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
