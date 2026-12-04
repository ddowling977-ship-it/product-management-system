import pb from "@/lib/pocketbase";

export const dynamic = "force-dynamic";

export default async function Products() {
  const products = await pb.collection("products").getFullList({
    sort: "brand",
  });

  return (
    <main>
      <h1>Products</h1>
      <p>View and manage all products in the system.</p>

      <a href="/add-product">
        <button className="add-button">Add Product</button>
      </a>

      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <a href={`/product/${product.id}`}>
            <h2>{product.model}</h2>
            </a>
            <p>Brand: {product.brand}</p>
            <p>Price: €{product.price}</p>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}