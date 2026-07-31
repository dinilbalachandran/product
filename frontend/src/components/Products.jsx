import { useEffect, useState } from "react";
import axios from "axios";
import Product from "./Product";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const baseUrl =
          import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
        const response = await axios.get(`${baseUrl}/products`);
        setProducts(response.data.data);
      } catch (err) {
        const detail =
          err.code === "ERR_NETWORK"
            ? `Could not reach ${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"} — is the backend running and CORS-enabled?`
            : err.response
            ? `Server responded with ${err.response.status}: ${err.response.statusText}`
            : err.message;
        setError(`Failed to fetch products. ${detail}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <h2 className="mt-10 text-center text-2xl font-semibold">
        Loading products...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="mt-10 text-center text-2xl text-red-500">
        {error}
      </h2>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1 className="mb-8 text-center text-4xl font-bold">
        Products
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;