"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(()=> {
    if(!isAuthenticated) {
      router.push("/login");
    }
  },[isAuthenticated]);

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold">Dashboard</h1>
    </div>
  );
}