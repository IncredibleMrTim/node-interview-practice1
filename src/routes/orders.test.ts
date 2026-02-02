import request from "supertest";
import express from "express";
import { mockPrisma } from "../setupTests";
import ordersRouter from "./orders";

describe("ordersRouter", () => {
  let app: express.Application;

  beforeEach(() => {
    app = express();
    app.use("/orders", ordersRouter);
    jest.clearAllMocks();
  });

  const mockOrders = [
    {
      id: "1",
      customerName: "John Doe",
      customerEmail: "john@example.com",
      customerPhone: "+1234567890",
      status: "pending",
      totalAmount: "99.99",
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      customerName: "Jane Doe",
      customerEmail: "jane@example.com",
      customerPhone: "+0987654321",
      status: "completed",
      totalAmount: "149.99",
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  describe("GET /orders", () => {
    it("should return all orders", async () => {
      mockPrisma.order.findMany.mockResolvedValue(mockOrders);

      const res = await request(app).get("/orders");

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].customerName).toBe("John Doe");
      expect(res.body[1].customerName).toBe("Jane Doe");
    });

    it("should handle database errors", async () => {
      mockPrisma.order.findMany.mockRejectedValue(
        new Error("Database connection failed"),
      );

      const res = await request(app).get("/orders");

      expect(res.status).toBe(500);
      expect(res.body.error).toBe("Failed to fetch Orders");
    });
  });

  describe("GET /orders/:id", () => {
    it("should return a single order by id", async () => {
      mockPrisma.order.findFirst.mockResolvedValue(mockOrders[0]);

      const res = await request(app).get("/orders/1");

      expect(res.status).toBe(200);
      expect(res.body.customerName).toBe("John Doe");
      expect(res.body.id).toBe("1");
    });

    it("should return 404 when order not found", async () => {
      mockPrisma.order.findFirst.mockResolvedValue(null);

      const res = await request(app).get("/orders/999");

      expect(res.status).toBe(404);
      expect(res.body.error).toBe("Order not found");
    });

    it("should handle database errors", async () => {
      mockPrisma.order.findFirst.mockRejectedValue(new Error("Database error"));

      const res = await request(app).get("/orders/1");

      expect(res.status).toBe(500);
      expect(res.body.error).toBe("Failed to fetch Order");
    });
  });
});
