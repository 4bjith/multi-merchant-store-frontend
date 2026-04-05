"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/features/products/api";
import { Product } from "@/features/products/types";

export default function ProductPage() {
    const [product, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const storeId = "693f8951c2b0b53b7641b540"; // 🔥 replace later dynamically

    useEffect(()=> {
        async function load() {
            try {
                const data = await getProducts(storeId);
                setProducts(data.data || []);
            }catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        load();
    },[]);

    if (loading) return <p className="p-6">Loading...</p>;

    return (
        <div className="p-6 text-black">
            <h1 className="text-xl font-semibold mb-4">Products</h1>

            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2">Title</th>
                        <th>Pricce</th>
                        <th>Stck</th>
                    </tr>
                </thead>

                <tbody>
                    {product.map((p) => (
                        <tr key={p._id} className="border-t">
                            <td className="p-2">{p.title}</td>
                            <td>{p.price}</td>
                            <td>{p.stock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}