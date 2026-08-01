import { z } from "zod";

export const productIdSchema = z.object({
  id: z.coerce
    .number()
    .int("ID phải là số nguyên")
    .positive("ID phải lớn hơn 0"),
});

export const createProductSchema = z.object({
  image: z
    .string()
    .trim()
    .url("Ảnh phải là URL hợp lệ")
    .max(255, "Đường dẫn ảnh tối đa 255 ký tự"),
  name: z
    .string()
    .trim()
    .min(1, "Tên sản phẩm là bắt buộc")
    .max(255, "Tên sản phẩm tối đa 255 ký tự"),
  price: z.coerce
    .number("Giá phải là số")
    .positive("Giá phải lớn hơn 0")
    .max(99999999.99, "Giá quá lớn"),
});

export const updateProductSchema = createProductSchema;
