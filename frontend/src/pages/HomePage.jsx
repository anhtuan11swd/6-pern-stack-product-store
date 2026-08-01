import { Package, Plus, RefreshCw } from "lucide-react";
import { useEffect } from "react";
import AddProductModal from "../components/AddProductModal.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useProductStore } from "../store/useProductStore.js";

function HomePage() {
  const products = useProductStore((state) => state.products);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const resetForm = useProductStore((state) => state.resetForm);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleOpenAddModal = () => {
    resetForm();
    document.getElementById("add_product_modal")?.showModal();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-bold text-3xl">Sản phẩm</h1>
        <div className="flex gap-2">
          <button
            className="btn btn-primary"
            onClick={handleOpenAddModal}
            type="button"
          >
            <Plus className="size-5" />
            Thêm sản phẩm
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => fetchProducts()}
            type="button"
          >
            <RefreshCw className="size-5" />
            Tải lại
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex min-h-96 items-center justify-center">
          <span className="loading loading-spinner loading-lg" />
        </div>
      )}

      {error && !loading && (
        <div className="alert alert-error" role="alert">
          <span className="font-semibold">Lỗi:</span> {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="flex min-h-96 flex-col items-center justify-center gap-4 text-center">
          <Package className="size-16 opacity-40" />
          <p className="text-lg">Không có sản phẩm</p>
          <button
            className="btn btn-primary"
            onClick={() => fetchProducts()}
            type="button"
          >
            <RefreshCw className="size-5" />
            Làm mới
          </button>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <AddProductModal />
    </div>
  );
}

export default HomePage;
