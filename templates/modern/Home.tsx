import ProductCard from "./ProductCard";

export default function ModernHome({
  products,
}: {
  products: any[];
}) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}