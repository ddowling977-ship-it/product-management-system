import pb from "@/lib/pocketbase";

export const dynamic = "force-dynamic";

export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = await pb.collection("products").getOne(id);

  return (
    <main>
      <h1>{product.model}</h1>

      <div className="product-card">
        <h2>{product.brand}</h2>
        <p>Price: €{product.price}</p>
        <p>{product.description}</p>

        <a href="/products">Back to Products</a>
      </div>
    </main>
  );
}