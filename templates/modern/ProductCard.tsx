export default function ProductCard({ product }: any) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img
        src={
          product.images?.[0].startsWith("/uploads")
            ? `http://localhost:4000${product.images[0]}`
            : product.images[0]
        }
        className="h-40 w-full object-cover mb-2"
      />

      <h2 className="font-semibold">{product.title}</h2>
      <p>₹ {product.price}</p>
    </div>
  );
}