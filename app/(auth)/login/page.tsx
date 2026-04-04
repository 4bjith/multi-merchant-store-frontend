"use client";  // indicating the component will run on the client side


//--------------Important imports------------------

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";

//------------------Login Page------------------
export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    try {
      setError("");

      const data = await apiFetch("/login/user", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      //----------Seting API Response in localstorage--------
      setAuth(data.user, data.token);

      router.push("/dashboard");
    }catch (err: any) {
      setError(err.message);
    }finally{
      setLoading(false);
    }
    
  }


    return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Login</h1>

      <input
        placeholder="Email"
        className="border p-2"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        className="border p-2"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="bg-black text-white px-4 py-2"
      >
        Login
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}