import redis from "@/lib/redis";
import pb from "@/lib/pocketbase";

export const dynamic = "force-dynamic";

export default async function Home() {
  let productCount = await redis.get("product-count");

  if (productCount === null) {
    const products = await pb.collection("products").getFullList();
    productCount = products.length;

    await redis.set("product-count", productCount, {
      ex: 60,
    });
  }

  return (
    <main>
      <h1>Product Management System</h1>
      <p>Welcome to the product management dashboard.</p>

      <h2>Manage your products</h2>
      <p>View, add, update and manage products in one place.</p>

      <div className="product-card">
        <h2>Product Statistics</h2>
        <p>Total products: {productCount}</p>
        <p>Product data is cached using Redis.</p>
      </div>

      <a href="/products">View Products</a>
    </main>
  );
}
