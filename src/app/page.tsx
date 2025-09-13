"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient"; // مسیر lib/supabaseClient

type Product = {
  id: string;
  name: string;
  description?: string;
  price?: number;
  img?: string;
  created_at?: string;
  updated_at?: string;
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      const { data, error } = await supabase.from("detail").select("*");
      if (error) {
        console.error("Error fetching products:", error.message);
        setErrorMsg(error.message);
      } else {
        setProducts(data as Product[]);
        setErrorMsg(null);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;
  if (errorMsg) return <p className="p-6 text-red-500">Error: {errorMsg}</p>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      {products.length === 0 && <p>No products found.</p>}
      {products.map((p) => (
        <div
          key={p.id}
          className="mb-2 p-3 border rounded flex items-center justify-between"
        >
          <div>
            <span className="font-semibold">{p.name}</span>
            {p.price !== undefined && (
              <p className="text-sm text-gray-700">${p.price}</p>
            )}
            {p.description && <p className="text-sm text-gray-500">{p.description}</p>}
          </div>
          {p.img ? (
            <img
              src={p.img}
              alt={p.name}
              className="w-12 h-12 object-cover rounded"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
              No Image
            </div>
          )}
        </div>
      ))}

      {/* ====== خط تستی ====== */}
      <div className="mt-6 p-4 border-t">
        <p className="text-blue-600 font-bold">
          Test: {products.length} products loaded
        </p>
      </div>
      <button className="mt-6 px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
  تست Tailwind
</button>

    </main>
  );
}
