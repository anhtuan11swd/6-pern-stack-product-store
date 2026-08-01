import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProductStore } from "../store/useProductStore.js";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentProduct = useProductStore((state) => state.currentProduct);
  const formData = useProductStore((state) => state.formData);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);
  const fetchProduct = useProductStore((state) => state.fetchProduct);
  const setFormData = useProductStore((state) => state.setFormData);
  const updateProduct = useProductStore((state) => state.updateProduct);
  const deleteProduct = useProductStore((state) => state.deleteProduct);

  useEffect(() => {
    fetchProduct(id);
  }, [fetchProduct, id]);

  const isFormValid =
    formData.name.trim() && formData.price.trim() && formData.image.trim();

  const handleSave = async (event) => {
    event.preventDefault();
    await updateProduct(id);
  };

  const handleDelete = async () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      await deleteProduct(id);
      navigate("/");
    }
  };

  if (loading && !currentProduct) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (error && !currentProduct) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="alert alert-error" role="alert">
          <span className="font-semibold">Lỗi:</span> {error}
        </div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center gap-4">
        <p className="text-lg">Không tìm thấy sản phẩm</p>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/")}
          type="button"
        >
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <button
        className="btn btn-ghost mb-6"
        onClick={() => navigate("/")}
        type="button"
      >
        <ArrowLeft className="size-4" />
        Quay lại
      </button>

      <div className="grid gap-8 lg:grid-cols-2">
        <figure className="overflow-hidden rounded-box shadow">
          <img
            alt={currentProduct.name}
            className="h-96 w-full object-cover"
            src={currentProduct.image}
          />
        </figure>

        <form className="flex flex-col gap-4" onSubmit={handleSave}>
          <h1 className="font-bold text-3xl">{currentProduct.name}</h1>

          <label className="form-control w-full">
            <div className="label">
              <span className="label-text">Tên sản phẩm</span>
            </div>
            <input
              className="input input-bordered w-full"
              onChange={(event) => setFormData("name", event.target.value)}
              type="text"
              value={formData.name}
            />
          </label>

          <label className="form-control w-full">
            <div className="label">
              <span className="label-text">Giá</span>
            </div>
            <input
              className="input input-bordered w-full"
              min="0"
              onChange={(event) => setFormData("price", event.target.value)}
              step="0.01"
              type="number"
              value={formData.price}
            />
          </label>

          <label className="form-control w-full">
            <div className="label">
              <span className="label-text">URL hình ảnh</span>
            </div>
            <input
              className="input input-bordered w-full"
              onChange={(event) => setFormData("image", event.target.value)}
              type="text"
              value={formData.image}
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              className="btn btn-primary"
              disabled={loading || !isFormValid}
              type="submit"
            >
              {loading && (
                <span className="loading loading-spinner loading-sm" />
              )}
              {!loading && <Save className="size-4" />}
              Lưu thay đổi
            </button>
            <button
              className="btn btn-error"
              onClick={handleDelete}
              type="button"
            >
              <Trash2 className="size-4" />
              Xóa
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductPage;
