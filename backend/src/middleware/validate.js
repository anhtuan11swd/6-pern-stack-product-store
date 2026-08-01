import {
  createProductSchema,
  productIdSchema,
  updateProductSchema,
} from "../validators/productValidator.js";

function validate(schema, source) {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      return _res.status(400).json({
        errors: result.error.flatten().fieldErrors,
        message: "Dữ liệu không hợp lệ",
        success: false,
      });
    }
    req[source] = result.data;
    next();
  };
}

export const validateCreateProduct = validate(createProductSchema, "body");
export const validateProductId = validate(productIdSchema, "params");
export const validateUpdateProduct = validate(updateProductSchema, "body");
