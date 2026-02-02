import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger/swagger";
import express from "express";
import cors from "cors";
import productsRouter from "./routes/products";
import usersRouter from "./routes/users";
import ordersRouter from "./routes/orders";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productsRouter);
app.use("/users", usersRouter);
app.use("/orders", ordersRouter);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;
