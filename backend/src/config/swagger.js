const productExample = {
  created_at: "2026-08-01T08:15:30.000Z",
  id: 1,
  image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab",
  name: "iPhone 17 Pro 256GB",
  price: "1299.99",
};

const createProductExample = {
  image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  name: "MacBook Pro 14 inch",
  price: 2499,
};

const updateProductExample = {
  image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  name: "AirPods Pro 2",
  price: 249.99,
};

const error400Example = {
  errors: {
    image: ["Ảnh phải là URL hợp lệ"],
    price: ["Giá phải lớn hơn 0"],
  },
  message: "Dữ liệu không hợp lệ",
  success: false,
};

const error404Example = {
  message: "Không tìm thấy sản phẩm",
  success: false,
};

const error429Example = {
  message: "Quá nhiều yêu cầu",
  success: false,
};

const error403Example = {
  message: "Truy cập bị từ chối",
  success: false,
};

const error500Example = {
  message: "Lỗi máy chủ nội bộ",
  success: false,
};

export const swaggerSpec = {
  components: {
    responses: {
      BadRequest: {
        content: {
          "application/json": {
            example: error400Example,
          },
        },
        description: "Dữ liệu đầu vào không hợp lệ",
      },
      BotForbidden: {
        content: {
          "application/json": {
            example: error403Example,
          },
        },
        description: "Request bị chặn bởi Arcjet (bot)",
      },
      Forbidden: {
        content: {
          "application/json": {
            example: error403Example,
          },
        },
        description: "Request bị từ chối",
      },
      InternalServerError: {
        content: {
          "application/json": {
            example: error500Example,
          },
        },
        description: "Lỗi máy chủ nội bộ",
      },
      NotFound: {
        content: {
          "application/json": {
            example: error404Example,
          },
        },
        description: "Không tìm thấy sản phẩm",
      },
      TooManyRequests: {
        content: {
          "application/json": {
            example: error429Example,
          },
        },
        description: "Vượt quá giới hạn request (rate limit)",
      },
    },
    schemas: {
      CreateProductInput: {
        example: createProductExample,
        properties: {
          image: {
            description: "Đường dẫn ảnh sản phẩm (URL hợp lệ)",
            example: createProductExample.image,
            type: "string",
          },
          name: {
            description: "Tên sản phẩm (1–255 ký tự)",
            example: createProductExample.name,
            type: "string",
          },
          price: {
            description: "Giá sản phẩm (số dương)",
            example: createProductExample.price,
            type: "number",
          },
        },
        required: ["name", "price", "image"],
        type: "object",
      },
      ErrorResponse: {
        example: error400Example,
        properties: {
          errors: {
            description: "Chi tiết lỗi theo từng trường",
            type: "object",
          },
          message: {
            description: "Thông báo lỗi",
            example: "Dữ liệu không hợp lệ",
            type: "string",
          },
          success: {
            description: "Trạng thái thành công",
            example: false,
            type: "boolean",
          },
        },
        type: "object",
      },
      Product: {
        example: productExample,
        properties: {
          created_at: {
            description: "Thời điểm tạo sản phẩm",
            example: productExample.created_at,
            format: "date-time",
            type: "string",
          },
          id: {
            description: "ID tự tăng của sản phẩm",
            example: productExample.id,
            type: "integer",
          },
          image: {
            description: "Đường dẫn ảnh sản phẩm",
            example: productExample.image,
            type: "string",
          },
          name: {
            description: "Tên sản phẩm",
            example: productExample.name,
            type: "string",
          },
          price: {
            description: "Giá sản phẩm (DECIMAL(10,2))",
            example: productExample.price,
            type: "string",
          },
        },
        type: "object",
      },
      ProductList: {
        properties: {
          data: {
            description: "Danh sách sản phẩm",
            items: { $ref: "#/components/schemas/Product" },
            type: "array",
          },
          success: {
            description: "Trạng thái thành công",
            example: true,
            type: "boolean",
          },
        },
        type: "object",
      },
      ProductResponse: {
        properties: {
          data: { $ref: "#/components/schemas/Product" },
          success: {
            description: "Trạng thái thành công",
            example: true,
            type: "boolean",
          },
        },
        type: "object",
      },
      UpdateProductInput: {
        example: updateProductExample,
        properties: {
          image: {
            description: "Đường dẫn ảnh sản phẩm (URL hợp lệ)",
            example: updateProductExample.image,
            type: "string",
          },
          name: {
            description: "Tên sản phẩm (1–255 ký tự)",
            example: updateProductExample.name,
            type: "string",
          },
          price: {
            description: "Giá sản phẩm (số dương)",
            example: updateProductExample.price,
            type: "number",
          },
        },
        required: ["name", "price", "image"],
        type: "object",
      },
    },
  },
  info: {
    description:
      "REST API quản lý sản phẩm cho cửa hàng PERN Stack. Bảo vệ bởi Arcjet (Shield, Bot Detection, Token Bucket Rate Limiting).",
    title: "Product Store API",
    version: "1.0.0",
  },
  openapi: "3.0.0",
  paths: {
    "/products": {
      get: {
        description:
          "Trả về danh sách tất cả sản phẩm, sắp xếp theo thời gian tạo mới nhất.",
        responses: {
          200: {
            content: {
              "application/json": {
                example: {
                  data: [
                    productExample,
                    {
                      created_at: "2026-07-30T14:20:00.000Z",
                      id: 2,
                      image:
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
                      name: "Apple Watch Series 10",
                      price: "399.00",
                    },
                  ],
                  success: true,
                },
              },
            },
            description: "Lấy danh sách sản phẩm thành công",
          },
          403: { $ref: "#/components/responses/Forbidden" },
          429: { $ref: "#/components/responses/TooManyRequests" },
          500: { $ref: "#/components/responses/InternalServerError" },
        },
        security: [{ arcjet: [] }],
        summary: "Lấy danh sách sản phẩm",
        tags: ["Products"],
      },
      post: {
        description: "Tạo sản phẩm mới với name, price, image.",
        requestBody: {
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateProductInput" },
            },
          },
          required: true,
        },
        responses: {
          201: {
            content: {
              "application/json": {
                example: {
                  data: productExample,
                  success: true,
                },
              },
            },
            description: "Tạo sản phẩm thành công",
          },
          400: { $ref: "#/components/responses/BadRequest" },
          403: { $ref: "#/components/responses/Forbidden" },
          429: { $ref: "#/components/responses/TooManyRequests" },
          500: { $ref: "#/components/responses/InternalServerError" },
        },
        security: [{ arcjet: [] }],
        summary: "Tạo sản phẩm mới",
        tags: ["Products"],
      },
    },
    "/products/{id}": {
      delete: {
        description: "Xóa sản phẩm theo ID.",
        parameters: [
          {
            example: 1,
            in: "path",
            name: "id",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          200: {
            content: {
              "application/json": {
                example: {
                  data: productExample,
                  success: true,
                },
              },
            },
            description: "Xóa sản phẩm thành công",
          },
          400: { $ref: "#/components/responses/BadRequest" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          429: { $ref: "#/components/responses/TooManyRequests" },
          500: { $ref: "#/components/responses/InternalServerError" },
        },
        security: [{ arcjet: [] }],
        summary: "Xóa sản phẩm",
        tags: ["Products"],
      },
      get: {
        description: "Trả về chi tiết một sản phẩm theo ID.",
        parameters: [
          {
            example: 1,
            in: "path",
            name: "id",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          200: {
            content: {
              "application/json": {
                example: {
                  data: productExample,
                  success: true,
                },
              },
            },
            description: "Lấy chi tiết sản phẩm thành công",
          },
          400: { $ref: "#/components/responses/BadRequest" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          429: { $ref: "#/components/responses/TooManyRequests" },
          500: { $ref: "#/components/responses/InternalServerError" },
        },
        security: [{ arcjet: [] }],
        summary: "Lấy chi tiết sản phẩm",
        tags: ["Products"],
      },
      put: {
        description: "Cập nhật toàn bộ thông tin sản phẩm theo ID.",
        parameters: [
          {
            example: 1,
            in: "path",
            name: "id",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateProductInput" },
            },
          },
          required: true,
        },
        responses: {
          200: {
            content: {
              "application/json": {
                example: {
                  data: {
                    created_at: "2026-08-01T08:15:30.000Z",
                    id: 1,
                    image: updateProductExample.image,
                    name: updateProductExample.name,
                    price: "249.99",
                  },
                  success: true,
                },
              },
            },
            description: "Cập nhật sản phẩm thành công",
          },
          400: { $ref: "#/components/responses/BadRequest" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          429: { $ref: "#/components/responses/TooManyRequests" },
          500: { $ref: "#/components/responses/InternalServerError" },
        },
        security: [{ arcjet: [] }],
        summary: "Cập nhật sản phẩm",
        tags: ["Products"],
      },
    },
  },
  servers: [
    {
      description: "Server phát triển",
      url: "http://localhost:3000/api/v1",
    },
  ],
  tags: [
    {
      description: "Quản lý sản phẩm (CRUD)",
      name: "Products",
    },
  ],
};

export const swaggerOptions = {
  customSiteTitle: "Product Store API Docs",
};
