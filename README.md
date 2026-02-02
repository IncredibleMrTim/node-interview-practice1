# Interview Practice 1

A Node.js Express API for managing users, products, and orders with TypeScript, Prisma ORM, and PostgreSQL.

## Features

- **User Management**: Create, read, and manage users
- **Product Management**: Manage products with pricing and inventory
- **Order Management**: Handle customer orders
- **Database**: PostgreSQL with Prisma ORM
- **API Documentation**: Swagger/OpenAPI documentation
- **Testing**: Jest with supertest for API testing
- **Type Safety**: Full TypeScript support

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5
- **Language**: TypeScript
- **Database**: PostgreSQL (with Neon serverless support)
- **ORM**: Prisma
- **Testing**: Jest + Supertest
- **Documentation**: Swagger JSDoc

## Prerequisites

- Node.js 18+
- PostgreSQL database (or Neon serverless)
- npm or yarn

## Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd node-interview-practice1
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Update `.env` with your database connection:
```
DATABASE_URL="postgresql://user:password@localhost:5432/interview_practice"
```

4. Run Prisma migrations:
```bash
npx prisma migrate dev
```

## Running the Application

### Development
```bash
npm run dev
```

The server will start on `http://localhost:3000` and restart automatically on file changes.

### Production Build
```bash
npm run build
npm start
```

## API Documentation

Once the server is running, visit `http://localhost:3000/api-docs` to explore the API with Swagger UI.

## Available Routes

- **Users**: `GET /users`, `GET /users/:id`
- **Products**: `GET /products`, `GET /products/:id`
- **Orders**: `GET /orders`, `GET /orders/:id`

## Testing

Run all tests:
```bash
npm test
```

Run tests for a specific route:
```bash
npm test -- src/routes/users.test.ts
```

Run tests in watch mode:
```bash
npm test -- --watch
```

## Project Structure

```
src/
├── routes/           # API route handlers
│   ├── users.ts
│   ├── products.ts
│   ├── orders.ts
│   └── *.test.ts     # Route tests
├── setupTests.ts     # Jest test configuration
├── prisma.ts         # Prisma client setup
└── index.ts          # Application entry point
```

## Database Schema

The application uses Prisma to manage the database schema. Key models include:

- **User**: Stores user information (firstName, surname, email, phone, role)
- **Product**: Manages product data
- **Order**: Tracks customer orders

## Contributing

When adding new features:

1. Create route handlers in `src/routes/`
2. Add corresponding tests in `src/routes/*.test.ts`
3. Update the Prisma schema if needed
4. Add Swagger documentation comments
5. Run tests to ensure all pass

## License

ISC
