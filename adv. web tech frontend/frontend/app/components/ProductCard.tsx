import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <div>
      <h3>{product.name}</h3>
      <Link href={`/products/${product.id}`}>View</Link>
    </div>
  );
}
