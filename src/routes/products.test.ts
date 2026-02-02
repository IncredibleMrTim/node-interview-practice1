import request from "supertest";
import express from "express";
import { mockPrisma } from "../setupTests";
import productsRouter from "./products";

describe("productsRouter", () => {
  let app: express.Application;

  beforeEach(() => {
    app = express();
    app.use("/products", productsRouter);
    jest.clearAllMocks();
  });

  const mockProducts = [
    {
      id: "1",
      name: "Product 1",
      description: "A great product",
      price: "99.99",
      stock: 10,
      isFeatured: true,
      isEnquiryOnly: false,
      categoryId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deleted: false,
    },
    {
      id: "2",
      name: "Product 2",
      description: "Another great product",
      price: "49.99",
      stock: 5,
      isFeatured: false,
      isEnquiryOnly: false,
      categoryId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deleted: false,
    },
  ];

  describe("GET /products", () => {
    it("should return all products", async () => {
      mockPrisma.product.findMany.mockResolvedValue(mockProducts);

      const res = await request(app).get("/products");

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].name).toBe("Product 1");
    });

    it("should handle database error", async () => {
      mockPrisma.product.findMany.mockRejectedValue(
        new Error("Database connection failed"),
      );
      const res = await request(app).get("/products");

      expect(res.status).toBe(500);
      expect(res.body.error).toBe("Failed to fetch Products");
    });
  });

  describe("GET /products/:id", () => {
    it("should return a single product by id", async () => {
      mockPrisma.product.findUnique.mockResolvedValue(mockProducts[0]);

      const res = await request(app).get("/products/1");

      expect(res.status).toBe(200);
      expect(res.body.name).toBe("Product 1");
      expect(res.body.id).toBe("1");
    });

    it("should return 404 when a product is not found", async () => {
      mockPrisma.product.findUnique.mockResolvedValue(null);

      const res = await request(app).get("/products/999");

      expect(res.status).toBe(404);
      expect(res.body.error).toBe("Product not found");
    });

    it("should handle database error", async () => {
      mockPrisma.product.findUnique.mockRejectedValue(
        new Error("Database connection failed"),
      );
      const res = await request(app).get("/products/1");

      expect(res.status).toBe(500);
      expect(res.body.error).toBe("Failed to fetch Product");
    });
  });
});
