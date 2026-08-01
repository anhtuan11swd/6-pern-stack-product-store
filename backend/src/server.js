import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { initDB } from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

app.get("/test", (_req, res) => {
  res.json({ message: "Xin chào từ Backend" });
});

async function main() {
  try {
    await initDB();
    console.log("Khởi tạo database thành công");
    app.listen(PORT, () => {
      console.log(`Server đang chạy trên cổng ${PORT}`);
    });
  } catch (error) {
    console.error("Khởi tạo database thất bại:", error);
    process.exit(1);
  }
}

main();
