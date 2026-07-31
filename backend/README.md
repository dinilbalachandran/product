# Products & Categories API

Express + MongoDB (Mongoose) backend for the Products app.

## Setup

```bash
cd backend
npm install
cp .env.example .env   # then edit MONGO_URI if needed
npm run seed            # optional: populates sample categories & products
npm run dev              # starts on http://localhost:5000
```

## Project structure

```
backend/
  server.js                 entry point: loads env, connects DB, starts server
  src/
    app.js                  Express app: middleware, routes, error handlers
    config/db.js             MongoDB connection
    models/                  Mongoose schemas (Product, Category)
    controllers/              request handlers / business logic
    routes/                  Express routers
    validators/               express-validator rule sets per resource
    middleware/               validate, notFound, errorHandler
    utils/                   ApiResponse, ApiError, asyncHandler
    seed/seed.js              sample data loader
```

## Response format

Success:
```json
{ "success": true, "message": "Products fetched successfully", "count": 5, "data": [...] }
```

Error:
```json
{ "success": false, "message": "Category not found", "errors": [] }
```

## Endpoints

| Method | Path                  | Description          |
|--------|-----------------------|-----------------------|
| GET    | /api/products         | List products         |
| GET    | /api/products/:id     | Get one product       |
| POST   | /api/products         | Create a product      |
| PUT    | /api/products/:id     | Update a product      |
| DELETE | /api/products/:id     | Delete a product      |
| GET    | /api/categories        | List categories        |
| GET    | /api/categories/:id    | Get one category       |
| POST   | /api/categories        | Create a category      |
| PUT    | /api/categories/:id    | Update a category      |
| DELETE | /api/categories/:id    | Delete a category      |
| GET    | /api/health             | Health check            |
