import { Router, Request, Response } from "express";
import { query } from "../db";

// PURE NODE.JS //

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
    const result = await query("SELECT * from products");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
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
    const { id } = req.params;

    const result = await query("SELECT * FROM products WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

export default productsRouter;
