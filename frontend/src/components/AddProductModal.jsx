import { Plus, X } from "lucide-react";
import { useProductStore } from "../store/useProductStore.js";

function AddProductModal() {
  const formData = useProductStore((state) => state.formData);
  const loading = useProductStore((state) => state.loading);
  const addProduct = useProductStore((state) => state.addProduct);
  const setFormData = useProductStore((state) => state.setFormData);

  const isFormValid =
    formData.name.trim() && formData.price.trim() && formData.image.trim();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await addProduct();
    if (success) {
      document.getElementById("add_product_modal")?.close();
    }
  };

  return (
    <dialog className="modal" id="add_product_modal">
      <div className="modal-box">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-lg">Thêm sản phẩm</h3>
          <button
            aria-label="Đóng"
            className="btn btn-circle btn-ghost btn-sm"
            onClick={() =>
              document.getElementById("add_product_modal")?.close()
            }
            type="button"
          >
            <X className="size-5" />
          </button>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="form-control w-full">
            <div className="label">
              <span className="label-text">Tên sản phẩm</span>
            </div>
            <input
              className="input input-bordered w-full"
              onChange={(event) => setFormData("name", event.target.value)}
              placeholder="Nhập tên sản phẩm"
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
              placeholder="Nhập giá"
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
              placeholder="Nhập URL hình ảnh"
              type="text"
              value={formData.image}
            />
          </label>

          <button
            className="btn btn-primary"
            disabled={loading || !isFormValid}
            type="submit"
          >
            {loading && <span className="loading loading-spinner loading-sm" />}
            {!loading && <Plus className="size-5" />}
            {loading ? "Đang thêm..." : "Thêm sản phẩm"}
          </button>
        </form>
      </div>

      <div className="modal-backdrop" />
    </dialog>
  );
}

export default AddProductModal;
