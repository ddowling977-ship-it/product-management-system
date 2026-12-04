"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import pb from "@/lib/pocketbase";

export default function AddProduct() {
  const router = useRouter();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!brand || !model || !price || !description) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(price) <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    try {
      await pb.collection("products").create({
        brand,
        model,
        price: Number(price),
        description,
      });

      router.push("/products");
      router.refresh();
    } catch (error) {
      setError("Could not save product. Please try again.");
    }
  }

  return (
    <main>
      <h1>Add Product</h1>
      <p>Enter the details of the new product below.</p>

      <form className="product-form" onSubmit={handleSubmit}>
        <label>Product Name / Model</label>
        <input
          type="text"
          placeholder="Enter product name"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <label>Brand</label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="">Select a brand</option>
          <option value="Dell">Dell</option>
          <option value="Lenovo">Lenovo</option>
          <option value="Acer">Acer</option>
        </select>

        <label>Price (€)</label>
        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <label>Description</label>
        <textarea
          placeholder="Enter product description"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Add Product</button>
      </form>
    </main>
  );
}
