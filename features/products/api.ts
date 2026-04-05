import { apiFetch } from "@/lib/api";

export async function getProducts(storeId: string) {
    return apiFetch(`/product?storeId=${storeId}`);
}

export async function createProduct(formData: FormData) {

    return apiFetch("product", {
        method: "POST",
        body: formData,
    });

}