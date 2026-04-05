import { apiFetch } from "@/lib/api";

export default async function ProductPage({params}:any) {
    const { productId } = await params;
    const product = await apiFetch(`/products/${productId}`);

    return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{product.title}</h1>

      <img
        src={
            product.images[0].startsWith("/uploads")?
                `http://localhost:4000${product.images?.[0]}`
                : product.images[0]
        }
        className="h-60 mt-4"
      />

      <p className="mt-4">{product.description}</p>
      <p className="mt-2 font-semibold">₹ {product.price}</p>
    </div>
  );
}