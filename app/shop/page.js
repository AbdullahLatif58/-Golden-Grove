"use client";
import { useEffect, useState } from "react";

async function fetchProducts() {
  const res = await fetch("http://localhost:4000/products");
  const data = await res.json();
  
  return data.data || [];
}

export  default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading products...
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Shop Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
          >
            <div>
              <h2 className="text-lg font-bold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-2">{product.description}</p>
            </div>

            <div className="mt-2">
              <p className="text-blue-600 font-semibold text-lg">${product.price}</p>
              <p className="text-gray-500 text-sm">Category: {product.category}</p>
              <p className="text-gray-400 text-sm">Stock: {product.total_quantity}</p>
            </div>

            <button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded font-semibold transition-colors duration-200">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}