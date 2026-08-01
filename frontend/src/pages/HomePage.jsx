import { useEffect } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/useProductStore.js";

function HomePage() {
  const products = useProductStore((state) => state.products);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 font-bold text-3xl">Sản phẩm</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {products.map((product) => (
          <Link
            className="card bg-base-100 shadow"
            key={product.id}
            to={`/product/${product.id}`}
          >
            <figure>
              <img
                alt={product.name}
                className="h-48 w-full object-cover"
                src={product.image}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{product.name}</h2>
              <p className="font-semibold text-lg text-primary">
                {Number(product.price).toLocaleString("vi-VN")} ₫
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
