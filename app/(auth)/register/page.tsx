"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";


export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    number: "",
  });

  const handleRegister = async () => {
    await apiFetch("/register/user", {
      method: "POST",
      body: JSON.stringify({
        ...form,
        role: "merchant", // important logic for the platform user ie shop owner
      }),
    });
    
    router.push("/login");
  }
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Register</h1>

      <input
        placeholder="Name"
        className="border p-2"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        className="border p-2"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        placeholder="Phone"
        className="border p-2"
        onChange={(e) =>
          setForm({ ...form, number: e.target.value })
        }
      />

      <input
        placeholder="Password"
        type="password"
        className="border p-2"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button
        onClick={handleRegister}
        className="bg-black text-white px-4 py-2"
      >
        Register
      </button>
    </div>
  );
}