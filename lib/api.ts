

const BASE_URL = "http://localhost:4000";

export async function apiFetch(
    endpoint: string,
    options?: RequestInit
) {
    const token =
        typeof window !== "undefined"
            ? localStorage.getItem("token")
            : null;

    const headers: Record<string, string> = {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(options?.headers as Record<string, string>),
    };

    // Only add JSON Content-type if there is a body
    if (options?.body && !(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
        cache: "no-store", // force fetch data in Next.js
    });

    
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `API Error: ${res.status}`);
    }
    
    const data = await res.json();
    
    return data;
}