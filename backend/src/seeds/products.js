import { sql } from "../config/db.js";

const sampleProducts = [
  {
    image: "https://picsum.photos/seed/headphones/600/400",
    name: "Wireless Headphones",
    price: 1290000,
  },
  {
    image: "https://picsum.photos/seed/keyboard/600/400",
    name: "Mechanical Keyboard",
    price: 1890000,
  },
  {
    image: "https://picsum.photos/seed/mouse/600/400",
    name: "Gaming Mouse",
    price: 890000,
  },
  {
    image: "https://picsum.photos/seed/hub/600/400",
    name: "USB-C Hub",
    price: 590000,
  },
  {
    image: "https://picsum.photos/seed/monitor-arm/600/400",
    name: "Monitor Arm",
    price: 990000,
  },
  {
    image: "https://picsum.photos/seed/laptop-stand/600/400",
    name: "Laptop Stand",
    price: 690000,
  },
  {
    image: "https://picsum.photos/seed/monitor/600/400",
    name: "4K Monitor",
    price: 7490000,
  },
  {
    image: "https://picsum.photos/seed/speaker/600/400",
    name: "Bluetooth Speaker",
    price: 1190000,
  },
  {
    image: "https://picsum.photos/seed/switches/600/400",
    name: "Mechanical Switches",
    price: 350000,
  },
  {
    image: "https://picsum.photos/seed/webcam/600/400",
    name: "Webcam HD",
    price: 799000,
  },
];

async function main() {
  console.log("Đang kết nối database...");

  console.log("Đang xóa dữ liệu cũ...");
  await sql`TRUNCATE TABLE products RESTART IDENTITY`;

  console.log("Đang chèn sản phẩm mẫu...");
  for (const product of sampleProducts) {
    await sql`
      INSERT INTO products (name, price, image)
      VALUES (${product.name}, ${product.price}, ${product.image})
    `;
  }

  console.log("Seeded dữ liệu thành công!");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
