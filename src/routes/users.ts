import { Router, Request, Response } from "express";
import { prisma } from "../prisma";

const usersRouter = Router();

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all users
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         $ref: '#/components/responses/UserListSuccess'
 */
usersRouter.get("/", async (_req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({});
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     description: Retrieve a single user by their unique ID
 *     tags:
 *       - Users
 *     parameters:
 *       - $ref: '#/components/parameters/UserId'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/UserSuccess'
 *       404:
 *         $ref: '#/components/responses/UserNotFound'
 */
usersRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const user = await prisma.user.findFirst({
      where: { id },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error("Error fetching user");
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

export default usersRouter;
