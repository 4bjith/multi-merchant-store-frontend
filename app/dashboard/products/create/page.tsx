"use client";

import { useState } from "react";
import { createProduct } from "@/features/products/api";
import { useRouter } from "next/navigation";

export default function CreateProductPage() {

    //-----------store id ----------
    const storeid: string = "693f8951c2b0b53b7641b540"
    const router = useRouter();

    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        stock: "",
    });

    const [image, setImage] = useState<File | null>(null);

    const handleSubmit = async () => {
        const formData = new FormData();

        formData.append("storeId", storeid);
        formData.append("title", form.title);
        formData.append("description", form.description);
        formData.append("price", form.price);
        formData.append("stock", form.stock);
        formData.append("category", "default");

        if (image) {
            formData.append("images", image);
        }

        await createProduct(formData);

        router.push("/dashboard/products");
    };

    return (
        <div className="p-6 flex flex-col gap-4 text-black">
            <h1 className="text-xl font-semibold">Create Product</h1>

            <input
                placeholder="Title"
                className="border p-2"
                onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                }
            />

            <input
                placeholder="Description"
                className="border p-2"
                onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                }
            />

            <input
                placeholder="Price"
                type="number"
                className="border p-2"
                onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                }
            />

            <input
                placeholder="Stock"
                type="number"
                className="border p-2"
                onChange={(e) =>
                    setForm({ ...form, stock: e.target.value })
                }
            />

            <input
                type="file"
                onChange={(e) =>
                    setImage(e.target.files?.[0] || null)
                }
            />

            <button
                onClick={handleSubmit}
                className="bg-black text-white px-4 py-2"
            >
                Create
            </button>
        </div>
    );

}