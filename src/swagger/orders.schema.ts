export const ordersSchema = {
  schemas: {
    Order: {
      type: "object",
      properties: {
        id: {
          type: "string",
          format: "uuid",
          description: "Unique identifier for the order"
        },
        customerName: {
          type: "string",
          nullable: true,
          description: "Customer's full name"
        },
        customerEmail: {
          type: "string",
          format: "email",
          nullable: true,
          description: "Customer's email address"
        },
        customerPhone: {
          type: "string",
          nullable: true,
          description: "Customer's phone number"
        },
        status: {
          type: "string",
          description: "Order status (e.g., pending, completed, cancelled)",
          enum: ["pending", "completed", "cancelled", "shipped"]
        },
        totalAmount: {
          type: "number",
          format: "decimal",
          description: "Total order amount"
        },
        notes: {
          type: "string",
          nullable: true,
          description: "Additional notes for the order"
        },
        createdAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the order was created"
        },
        updatedAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the order was last updated"
        }
      },
      required: ["id", "status", "totalAmount", "createdAt", "updatedAt"]
    },
    OrderProduct: {
      type: "object",
      properties: {
        id: {
          type: "string",
          format: "uuid",
          description: "Unique identifier for the order product"
        },
        orderId: {
          type: "string",
          format: "uuid",
          description: "Reference to the order"
        },
        productId: {
          type: "string",
          format: "uuid",
          description: "Reference to the product"
        },
        productName: {
          type: "string",
          description: "Product name at time of order"
        },
        quantity: {
          type: "integer",
          description: "Quantity ordered"
        },
        price: {
          type: "number",
          format: "decimal",
          description: "Unit price at time of order"
        },
        createdAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the line item was created"
        }
      },
      required: ["id", "orderId", "productId", "productName", "quantity", "price", "createdAt"]
    }
  },
  parameters: {
    OrderId: {
      in: "path",
      name: "id",
      required: true,
      schema: {
        type: "string",
        format: "uuid"
      },
      description: "The order ID"
    },
    OrderStatus: {
      in: "path",
      name: "status",
      required: true,
      schema: {
        type: "string",
        enum: ["pending", "completed", "cancelled", "shipped"]
      },
      description: "The order status to filter by"
    }
  },
  responses: {
    OrderNotFound: {
      description: "Order not found",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              error: {
                type: "string"
              }
            }
          },
          example: {
            error: "Order not found"
          }
        }
      }
    },
    OrderSuccess: {
      description: "Order found successfully",
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/Order"
          }
        }
      }
    },
    OrderListSuccess: {
      description: "List of orders retrieved successfully",
      content: {
        "application/json": {
          schema: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Order"
            }
          }
        }
      }
    }
  }
}
