import { Router, Request, Response } from "express";
import { prisma } from "../prisma";

const ordersRouter = Router();

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get all orders
 *     description: Retrieve a list of all orders
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderListSuccess'
 *       500:
 *         description: Failed to fetch orders
 */
ordersRouter.get("/", async (_req: Request, res: Response) => {
  try {
    const result = await prisma.order.findMany({});
    res.json(result);
  } catch (error) {
    console.error("Failed to fetch Orders");
    res.status(500).json({ error: "Failed to fetch Orders" });
  }
});

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get an order by ID
 *     description: Retrieve a single order by its unique ID
 *     tags:
 *       - Orders
 *     parameters:
 *       - $ref: '#/components/parameters/OrderId'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderSuccess'
 *       404:
 *         $ref: '#/components/responses/OrderNotFound'
 *       500:
 *         description: Failed to fetch order
 */
ordersRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const result = await prisma.order.findFirst({
      where: {
        id,
      },
    });

    if (!result) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(result);
  } catch (error) {
    console.error("Failed to fetch Order");
    res.status(500).json({ error: "Failed to fetch Order" });
  }
});

export default ordersRouter;
