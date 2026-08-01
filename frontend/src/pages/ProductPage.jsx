import { useEffect } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import { useProductStore } from "../store/useProductStore.js";

function ProductPage() {
  const { id } = useParams();
  const products = useProductStore((state) => state.products);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products.length]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const product = products.find((item) => String(item.id) === id);

  if (loading && !product) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center gap-4">
        <p className="text-lg">Không tìm thấy sản phẩm</p>
        <Link className="btn btn-primary" to="/">
          Quay lại
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Link className="btn btn-ghost mb-6" to="/">
        ← Quay lại
      </Link>
      <div className="card lg:card-side bg-base-100 shadow">
        <figure className="lg:w-1/2">
          <img
            alt={product.name}
            className="h-80 w-full object-cover"
            src={product.image}
          />
        </figure>
        <div className="card-body lg:w-1/2">
          <h1 className="card-title text-3xl">{product.name}</h1>
          <p className="font-semibold text-2xl text-primary">
            {Number(product.price).toLocaleString("vi-VN")} ₫
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
