import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const baseUrl =
          import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
        const response = await axios.get(`${baseUrl}/categories`);
        setCategories(response.data.data);
      } catch (err) {
        const detail =
          err.code === "ERR_NETWORK"
            ? `Could not reach ${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"} — is the backend running and CORS-enabled?`
            : err.response
            ? `Server responded with ${err.response.status}: ${err.response.statusText}`
            : err.message;
        setError(`Failed to fetch categories. ${detail}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <h2 className="mt-10 text-center text-2xl font-semibold">
        Loading categories...
      </h2>
    );
  }

  if (error) {
    return <h2 className="mt-10 text-center text-2xl text-red-500">{error}</h2>;
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1 className="mb-8 text-center text-4xl font-bold">Categories</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category._id}
            to="/products"
            className="flex flex-col items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-lg font-semibold capitalize text-gray-800">
              {category.name}
            </span>
            {category.description && (
              <span className="text-sm text-gray-500">
                {category.description}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
