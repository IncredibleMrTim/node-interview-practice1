export const usersSchema = {
  schemas: {
    User: {
      type: "object",
      properties: {
        id: {
          type: "string",
          format: "uuid",
          description: "Unique identifier for the user"
        },
        firstName: {
          type: "string",
          description: "User's first name"
        },
        surname: {
          type: "string",
          description: "User's surname"
        },
        email: {
          type: "string",
          format: "email",
          description: "User's email address"
        },
        phone: {
          type: "string",
          nullable: true,
          description: "User's phone number"
        },
        role: {
          type: "string",
          enum: ["USER", "ADMIN"],
          description: "User's role in the system"
        },
        createdAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the user was created"
        },
        updatedAt: {
          type: "string",
          format: "date-time",
          description: "Timestamp when the user was last updated"
        }
      },
      required: ["id", "firstName", "surname", "email", "role", "createdAt", "updatedAt"]
    },
    UserRole: {
      type: "string",
      enum: ["USER", "ADMIN"],
      description: "Available user roles"
    },
    Error: {
      type: "object",
      properties: {
        error: {
          type: "string",
          description: "Error message"
        }
      },
      required: ["error"]
    }
  },
  parameters: {
    UserId: {
      in: "path",
      name: "id",
      required: true,
      schema: {
        type: "string",
        format: "uuid"
      },
      description: "The user ID"
    }
  },
  responses: {
    UserNotFound: {
      description: "User not found",
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/Error"
          },
          example: {
            error: "User not found"
          }
        }
      }
    },
    UserSuccess: {
      description: "User found successfully",
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/User"
          }
        }
      }
    },
    UserListSuccess: {
      description: "List of users retrieved successfully",
      content: {
        "application/json": {
          schema: {
            type: "array",
            items: {
              $ref: "#/components/schemas/User"
            }
          }
        }
      }
    }
  }
}