import { apiFetch } from "@/lib/api";
import { Product } from "./types";

const BASE_URL = "http://localhost:4000";

export async function getProducts(storeId: string){
    return apiFetch(`/product?storeId=${storeId}`);
}

export async function createProduct(formData:FormData) {    
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
        },
        body: formData,
    });
    
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message);
    }

    return data;
}