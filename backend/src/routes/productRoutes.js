import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import {
  validateCreateProduct,
  validateProductId,
  validateUpdateProduct,
} from "../middleware/validate.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", validateProductId, getProduct);
router.post("/", validateCreateProduct, createProduct);
router.put("/:id", validateProductId, validateUpdateProduct, updateProduct);
router.delete("/:id", validateProductId, deleteProduct);

export default router;
