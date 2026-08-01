# PERN Stack Product Store

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Tính năng chính](#tính-năng-chính)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Hướng dẫn cài đặt](#hướng-dẫn-cài-đặt)
  - [Yêu cầu trước](#yêu-cầu-trước)
  - [Clone dự án](#clone-dự-án)
  - [Cài đặt Backend](#cài-đặt-backend)
  - [Cài đặt Frontend](#cài-đặt-frontend)
  - [Cấu hình môi trường](#cấu-hình-môi-trường)
  - [Seed dữ liệu mẫu](#seed-dữ-liệu-mẫu)
- [Cách sử dụng](#cách-sử-dụng)
  - [Chế độ phát triển](#chế-độ-phát-triển)
  - [Chế độ sản phẩm](#chế-độ-sản-phẩm)
- [API Endpoints](#api-endpoints)
- [Cấu trúc Database](#cấu-trúc-database)
- [Đóng góp](#đóng-góp)
- [Tác giả](#tác-giả)
- [Giấy phép](#giấy-phép)

---

## Giới thiệu

**PERN Stack Product Store** là ứng dụng quản lý sản phẩm được xây dựng bằng stack PERN (PostgreSQL, Express, React, Node.js). Ứng dụng cho phép người dùng thực hiện các thao tác CRUD (Tạo, Đọc, Cập nhật, Xóa) trên danh sách sản phẩm với giao diện thân thiện, hiện đại và hoàn toàn bằng tiếng Việt.

### Tại sao dự án này hữu ích?

- **Full-stack thực hành**: Áp dụng toàn bộ kiến thức từ database, backend API đến frontend UI
- **Công nghệ mới nhất**: Sử dụng các phiên bản mới nhất của Express 5, React 19, Vite 8, Tailwind CSS 4
- **Bảo mật tích hợp**: Tích hợp Arcjet cho rate limiting, bot detection và shield protection
- **API Documentation**: Tài liệu API tự động với Swagger/OpenAPI
- **Theme System**: 13 theme DaisyUI có thể chuyển đổi linh hoạt

---

---

## Công nghệ sử dụng

### Frontend

| Công nghệ        | Phiên bản | Mục đích                |
| ---------------- | --------- | ----------------------- |
| React            | 19.x      | Thư viện UI             |
| React DOM        | 19.x      | Render React ra DOM     |
| React Router DOM | 7.x       | Routing phía client     |
| Zustand          | 5.x       | Quản lý trạng thái      |
| Axios            | 1.x       | HTTP Client             |
| Tailwind CSS     | 4.x       | CSS Framework           |
| DaisyUI          | 5.x       | Component Library       |
| react-hot-toast  | 2.x       | Thông báo Toast         |
| lucide-react     | 1.x       | Biểu tượng              |
| Vite             | 8.x       | Build Tool & Dev Server |

### Backend

| Công nghệ          | Phiên bản | Mục đích                            |
| ------------------ | --------- | ----------------------------------- |
| Node.js            | -         | Runtime                             |
| Express            | 5.x       | HTTP Framework                      |
| PostgreSQL (Neon)  | -         | Database (Serverless)               |
| Zod                | 4.x       | Request Validation                  |
| @arcjet/node       | 1.x       | Bảo mật (Rate Limit, Bot Detection) |
| Helmet             | 8.x       | HTTP Security Headers               |
| Morgan             | 1.x       | HTTP Request Logging                |
| CORS               | 2.x       | Cross-origin Resource Sharing       |
| swagger-jsdoc      | 6.x       | OpenAPI Spec Generation             |
| swagger-ui-express | 5.x       | Swagger UI                          |

### Dev Tooling

| Công nghệ | Mục đích                |
| --------- | ----------------------- |
| Biome     | Linting & Formatting    |
| ESLint    | Additional Linting      |
| Nodemon   | Auto-restart Dev Server |

---

## Tính năng chính

1. **CRUD Operations** - Tạo, đọc, cập nhật, xóa sản phẩm
2. **Responsive Design** - Giao diện thích ứng trên mọi thiết bị
3. **13 Theme System** - Chuyển đổi giao diện với localStorage persistence
4. **Request Validation** - Zod validation cho tất cả request
5. **API Security** - Rate limiting, bot detection, shield protection (Arcjet)
6. **Swagger API Docs** - Tài liệu API tự động tại `/api-docs`
7. **Toast Notifications** - Thông báo thành công/lỗi cho người dùng
8. **Loading States** - Hiển thị loading spinner khi tải dữ liệu
9. **Mobile Navigation** - Hamburger menu trên thiết bị di động
10. **Vietnamese UI** - Giao diện hoàn toàn bằng tiếng Việt

---

## Cấu trúc dự án

```
6-pern-stack-product-store/
├── backend/
│   ├── src/
│   │   ├── server.js              # Entry point của Express server
│   │   ├── config/
│   │   │   ├── db.js              # PostgreSQL (Neon) config
│   │   │   └── swagger.js         # Swagger/OpenAPI config
│   │   ├── controllers/
│   │   │   └── productController.js  # CRUD handlers
│   │   ├── middleware/
│   │   │   ├── arcjetMiddleware.js # Rate limiting, bot detection
│   │   │   └── validate.js        # Zod validation middleware
│   │   ├── routes/
│   │   │   └── productRoutes.js   # API Routes
│   │   ├── seeds/
│   │   │   └── products.js        # Database seed script
│   │   └── validators/
│   │       └── productValidator.js # Zod schemas
│   └── biome.json
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx               # React entry point
│   │   ├── App.jsx                # Root component với routes
│   │   ├── index.css              # Tailwind CSS + DaisyUI imports
│   │   ├── components/
│   │   │   ├── AddProductModal.jsx # Modal thêm sản phẩm
│   │   │   ├── Navbar.jsx          # Navigation bar
│   │   │   ├── ProductCard.jsx     # Card hiển thị sản phẩm
│   │   │   └── ThemeSelector.jsx   # Theme switcher
│   │   ├── constants/
│   │   │   └── index.js           # Theme definitions
│   │   ├── pages/
│   │   │   ├── HomePage.jsx       # Trang chủ (danh sách sản phẩm)
│   │   │   └── ProductPage.jsx    # Trang chi tiết sản phẩm
│   │   └── store/
│   │       ├── useProductStore.js # Zustand store cho products
│   │       └── useThemeStore.js   # Zustand store cho theme
│   └── vite.config.js
│
├── package.json                   # Root package.json (monorepo)
└── README.md
```

---

## Hướng dẫn cài đặt

### Yêu cầu trước

- **Node.js** >= 18.x (khuyến nghị sử dụng LTS)
- **npm** >= 9.x
- **PostgreSQL** database (khuyến nghị sử dụng [Neon](https://neon.tech/) cho serverless)
- **Arcjet Account** (miễn phí) - Đăng ký tại [arcjet.com](https://arcjet.com/)

### Clone dự án

```bash
git clone https://github.com/anhtuan11swd/6-pern-stack-product-store.git
cd 6-pern-stack-product-store
```

### Cài đặt Backend

```bash
# Cài đặt dependencies từ root (backend dependencies nằm ở đây)
npm install
```

### Cài đặt Frontend

```bash
# Cài đặt frontend dependencies
cd frontend
npm install
cd ..
```

### Cấu hình môi trường

#### Backend

Tạo file `.env` trong thư mục `backend/`:

```bash
cp backend/.env.example backend/.env
```

Chỉnh sửa file `backend/.env` với các thông tin:

```env
# Server
PORT=3000

# PostgreSQL (Neon)
PG_USER=your_neon_username
PG_PASSWORD=your_neon_password
PG_HOST=your_neon_host
PG_DATABASE=your_neon_database

# Arcjet Security
ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development
```

#### Frontend

Tạo file `.env` trong thư mục `frontend/`:

```bash
cp frontend/.env.example frontend/.env
```

```env
VITE_API_URL=http://localhost:3000
```

### Seed dữ liệu mẫu

```bash
# Chạy seed script để thêm 10 sản phẩm mẫu
node backend/src/seeds/products.js
```

---

## Cách sử dụng

### Chế độ phát triển

Mở **2 terminal** chạy song song:

**Terminal 1 - Backend:**

```bash
npm run dev
```

Server sẽ chạy tại: `http://localhost:3000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

> **Lưu ý:** CORS đã được cấu hình sẵn để frontend có thể gọi API từ backend.

### Chế độ sản phẩm

```bash
# Build frontend
npm run build

# Khởi động production server
npm start
```

Trong chế độ production, Express sẽ serve file static từ `frontend/dist/` và tự động redirect tất cả routes về `index.html` cho SPA routing.

### Tài liệu API

Truy cập Swagger UI tại: `http://localhost:3000/api-docs`

---

## API Endpoints

**Base URL:** `http://localhost:3000/api/v1`

### Danh sách endpoints

| Method   | Endpoint               | Mô tả                | Request Body             |
| -------- | ---------------------- | -------------------- | ------------------------ |
| `GET`    | `/test`                | Health check         | -                        |
| `GET`    | `/api/v1/products`     | Lấy tất cả sản phẩm  | -                        |
| `GET`    | `/api/v1/products/:id` | Lấy sản phẩm theo ID | -                        |
| `POST`   | `/api/v1/products`     | Tạo sản phẩm mới     | `{ name, price, image }` |
| `PUT`    | `/api/v1/products/:id` | Cập nhật sản phẩm    | `{ name, price, image }` |
| `DELETE` | `/api/v1/products/:id` | Xóa sản phẩm         | -                        |

### Response Format

```json
// Thành công (GET all)
{
  "data": [...products],
  "success": true
}

// Thành công (GET single / POST / PUT / DELETE)
{
  "data": { ...product },
  "success": true
}

// Lỗi
{
  "message": "Mô tả lỗi",
  "success": false
}
```

### Validation Rules

- **name**: Bắt buộc, 1-255 ký tự
- **price**: Bắt buộc, số dương, tối đa 99,999,999.99
- **image**: Bắt buộc, URL hợp lệ, tối đa 255 ký tự

---

## Cấu trúc Database

### Bảng `products`

```sql
CREATE TABLE IF NOT EXISTS products (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    image       VARCHAR(255) NOT NULL,
    price       DECIMAL(10, 2) NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

| Field        | Kiểu dữ liệu       | Mô tả                               |
| ------------ | ------------------ | ----------------------------------- |
| `id`         | SERIAL PRIMARY KEY | ID tự động tăng                     |
| `name`       | VARCHAR(255)       | Tên sản phẩm                        |
| `image`      | VARCHAR(255)       | URL hình ảnh                        |
| `price`      | DECIMAL(10,2)      | Giá sản phẩm (tối đa 99,999,999.99) |
| `created_at` | TIMESTAMP          | Thời gian tạo (tự động)             |

---

## Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng tuân thủ các bước sau:

1. **Fork** dự án
2. Tạo branch mới: `git checkout -b feature/ten-tinh-nang`
3. Commit thay đổi: `git commit -m 'Thêm tính năng mới'`
4. Push lên branch: `git push origin feature/ten-tinh-nang`
5. Mở **Pull Request**

### Quy tắc Code

- Sử dụng **Biome** để format và lint code
- Viết commit message rõ ràng
- Cập nhật README nếu cần

---

## Tác giả

**Trần Anh Tuấn** - [@anhtuan11swd](https://github.com/anhtuan11swd)

---

## Giấy phép

Dự án được cấp phép theo **MIT License**.

```
MIT License

Copyright (c) 2026 Trần Anh Tuấn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Giải quyết sự cố

### Lỗi kết nối Database

- Kiểm tra thông tin PostgreSQL trong file `.env` có chính xác không
- Đảm bảo database đã được tạo trên Neon
- Kiểm tra kết nối internet

### Lỗi CORS

- Đảm bảo backend đang chạy trên port 3000
- Kiểm tra frontend `.env` có `VITE_API_URL=http://localhost:3000`

### Lỗi Port

- Kill process đang sử dụng port: `npx kill-port 3000`
- Hoặc thay đổi PORT trong file `.env`

### Lỗi Arcjet

- Kiểm tra `ARCJET_KEY` có hợp lệ không
- Đặt `ARCJET_ENV=development` khi chạy local

---

<p align="center">Made with ❤️ by <a href="https://github.com/anhtuan11swd">Trần Anh Tuấn</a></p>
