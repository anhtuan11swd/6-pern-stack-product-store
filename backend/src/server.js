import path from "node:path";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { initDB } from "./config/db.js";
import { swaggerOptions, swaggerSpec } from "./config/swagger.js";
import arcjetMiddleware from "./middleware/arcjetMiddleware.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

app.use(arcjetMiddleware);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, swaggerOptions),
);

app.get("/test", (_req, res) => {
  res.json({ message: "Xin chào từ Backend" });
});

app.use("/api/v1/products", productRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend", "dist")));
  app.get("/{*path}", (_req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
  });
}

async function main() {
  try {
    await initDB();
    console.log("Khởi tạo database thành công");
    app.listen(PORT, () => {
      console.log(`Server đang chạy trên cổng ${PORT}`);
      console.log(`Tài liệu API: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error("Khởi tạo database thất bại:", error);
    process.exit(1);
  }
}

main();
