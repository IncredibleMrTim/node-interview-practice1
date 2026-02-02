import swaggerJSDoc from "swagger-jsdoc";
import { usersSchema } from "./users.schema";
import { productsSchema } from "./products.schema";
import { ordersSchema } from "./orders.schema";

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Wizzington API",
      version: "1.0.0",
      description: "Node.js + TypeScript + Prisma API",
    },
    servers: [
      {
        url: "http://localhost:3001",
      },
    ],
    components: {
      schemas: {
        ...usersSchema.schemas,
        ...productsSchema.schemas,
        ...ordersSchema.schemas,
      },
      parameters: {
        ...usersSchema.parameters,
        ...productsSchema.parameters,
        ...ordersSchema.parameters,
      },
      responses: {
        ...usersSchema.responses,
        ...productsSchema.responses,
        ...ordersSchema.responses,
      },
    },
  },
  apis: ["./src/routes/*.ts"],
});
