import { sql } from "../config/db.js";

export async function getProducts(_req, res) {
  try {
    const products = await sql`
      SELECT * FROM products
      ORDER BY created_at DESC
    `;
    res.status(200).json({ data: products, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ", success: false });
  }
}

export async function getProduct(req, res) {
  try {
    const { id } = req.params;
    const products = await sql`
      SELECT * FROM products WHERE id = ${id}
    `;
    if (products.length === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy sản phẩm", success: false });
    }
    res.status(200).json({ data: products[0], success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ", success: false });
  }
}

export async function createProduct(req, res) {
  try {
    const { name, price, image } = req.body;
    if (!name || !price || !image) {
      return res
        .status(400)
        .json({ message: "Vui lòng điền đầy đủ thông tin", success: false });
    }
    const products = await sql`
      INSERT INTO products (name, price, image)
      VALUES (${name}, ${price}, ${image})
      RETURNING *
    `;
    res.status(201).json({ data: products[0], success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ", success: false });
  }
}

export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, price, image } = req.body;
    const updatedProduct = await sql`
      UPDATE products
      SET name = ${name}, price = ${price}, image = ${image}
      WHERE id = ${id}
      RETURNING *
    `;
    if (updatedProduct.length === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy sản phẩm", success: false });
    }
    res.status(200).json({ data: updatedProduct[0], success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ", success: false });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const deletedProduct = await sql`
      DELETE FROM products WHERE id = ${id}
      RETURNING *
    `;
    if (deletedProduct.length === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy sản phẩm", success: false });
    }
    res.status(200).json({ data: deletedProduct[0], success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ", success: false });
  }
}
