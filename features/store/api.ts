import { apiFetch } from "@/lib/api";
import { Store } from "./types";

export async function getStore(): Promise<Store[]> {
    return apiFetch("/stores");
}

export async function getStoreBySlug(slug:string) {
    const stores = await getStore();
    return stores.find((s) => s.slug === slug);
}