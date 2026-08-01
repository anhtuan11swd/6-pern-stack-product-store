import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/useProductStore.js";

function ProductCard({ product }) {
  const deleteProduct = useProductStore((state) => state.deleteProduct);

  return (
    <div className="card bg-base-100 shadow transition-shadow hover:shadow-lg">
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
        <div className="card-actions justify-end">
          <Link
            className="btn btn-primary btn-sm"
            to={`/product/${product.id}`}
          >
            <Pencil className="size-4" />
            Chỉnh sửa
          </Link>
          <button
            className="btn btn-error btn-sm"
            onClick={() => deleteProduct(product.id)}
            type="button"
          >
            <Trash2 className="size-4" />
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
