import request from "supertest";
import express from "express";
import { mockPrisma } from "../setupTests";
import usersRouter from "./users";

describe("usersRouter", () => {
  let app: express.Application;

  beforeEach(() => {
    app = express();
    app.use("/users", usersRouter);
    jest.clearAllMocks();
  });

  const mockUsers = [
    {
      id: "1",
      firstName: "John",
      surname: "Doe",
      email: "john@example.com",
      phone: "+1234567890",
      role: "USER",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      firstName: "Jane",
      surname: "Smith",
      email: "jane@example.com",
      phone: "+0987654321",
      role: "ADMIN",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  describe("GET /users", () => {
    it("should return all users", async () => {
      mockPrisma.user.findMany.mockResolvedValue(mockUsers);

      const res = await request(app).get("/users");

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].firstName).toBe("John");
    });

    it("should handle database errors", async () => {
      mockPrisma.user.findMany.mockRejectedValue(new Error("Database error"));

      const res = await request(app).get("/users");

      expect(res.status).toBe(500);
      expect(res.body.error).toBe("Failed to fetch Users");
    });
  });

  describe("GET /users/:id", () => {
    it("should return a single user by id", async () => {
      mockPrisma.user.findFirst.mockResolvedValue(mockUsers[0]);

      const res = await request(app).get("/users/1");

      expect(res.status).toBe(200);
      expect(res.body.id).toBe("1");
      expect(res.body.firstName).toBe("John");
    });

    it("should return 404 when no user is found", async () => {
      mockPrisma.user.findFirst.mockResolvedValue(null);

      const res = await request(app).get("/users/999");

      expect(res.status).toBe(404);
      expect(res.body.error).toBe("User not found");
    });

    it("should handle database errors", async () => {
      mockPrisma.user.findFirst.mockRejectedValue(new Error("Database error"));

      const res = await request(app).get("/users/1");

      expect(res.status).toBe(500);
      expect(res.body.error).toBe("Failed to fetch User");
    });
  });
});
