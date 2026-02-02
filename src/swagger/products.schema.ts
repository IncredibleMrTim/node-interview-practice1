export const productsSchema = {
  schemas: {
    Product: {
      type: "object",
      properties: {
        id: {
          type: "string",
          format: "uuid",
          description: "Unique identifier for the product"
        },
        name: {
          type: "string",
          description: "Product name"
        },
        description: {
          type: "string",
          nullable: true,
          description: "Product description"
        },
        price: {
          type: "number",
          format: "decimal",
          description: "Product price"
        },
        stock: {
          type: "integer",
          description: "Available stock quantity"
        },
        isFeatured: {
          type: "boolean",
          description: "Whether the product is featured"
        },
        isEnquiryOnly: {
          type: "boolean",
          description: "Whether the product is enquiry only"
        },
        categoryId: {
          type: "string",
          format: "uuid",
          nullable: true,
          description: "Category ID"
        },
        createdAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the product was created"
        },
        updatedAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the product was last updated"
        },
        deleted: {
          type: "boolean",
          description: "Whether the product is deleted"
        }
      },
      required: ["id", "name", "price", "stock", "isFeatured", "isEnquiryOnly", "createdAt", "updatedAt", "deleted"]
    }
  },
  parameters: {
    ProductId: {
      in: "path",
      name: "id",
      required: true,
      schema: {
        type: "string",
        format: "uuid"
      },
      description: "The product ID"
    }
  },
  responses: {
    ProductNotFound: {
      description: "Product not found",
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
            error: "Product not found"
          }
        }
      }
    },
    ProductSuccess: {
      description: "Product found successfully",
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/Product"
          }
        }
      }
    },
    ProductListSuccess: {
      description: "List of products retrieved successfully",
      content: {
        "application/json": {
          schema: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Product"
            }
          }
        }
      }
    }
  }
}
