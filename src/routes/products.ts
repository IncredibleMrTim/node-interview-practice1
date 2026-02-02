import { Router, Request, Response } from "express";
import { prisma } from "../prisma";

const productsRouter = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     description: Retrieve a list of all products
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         $ref: '#/components/responses/ProductListSuccess'
 */
productsRouter.get("/", async (req: Request, res: Response) => {
  try {
    const result = await prisma.product.findMany({});
    res.json(result);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch Products" });
  }
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     description: Retrieve a single product by its unique ID
 *     tags:
 *       - Products
 *     parameters:
 *       - $ref: '#/components/parameters/ProductId'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/ProductSuccess'
 *       404:
 *         $ref: '#/components/responses/ProductNotFound'
 */
productsRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const result = await prisma.product.findUnique({ where: { id } });

    if (!result) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Failed to fetch Product" });
  }
});

export default productsRouter;
