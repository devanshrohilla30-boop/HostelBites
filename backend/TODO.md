# Backend Refactor TODO

## Step 1: Create Utility & Config Files
- [x] utils/ApiError.js
- [x] utils/ApiResponse.js
- [x] utils/asyncHandler.js
- [x] config/index.js
- [x] config/db.js

## Step 2: Create Controllers
- [x] controllers/userController.js
- [x] controllers/restaurantController.js
- [x] controllers/foodController.js
- [x] controllers/orderController.js

## Step 3: Update Routes to Use Controllers
- [x] routes/userRoutes.js
- [x] routes/restaurantRoutes.js
- [x] routes/foodRoutes.js
- [x] routes/orderRoutes.js

## Step 4: Update Server & Seed
- [x] server.js (add centralized error handling, 404 fallback, config)
- [x] seed.js (use env variable for Mongo URI)

## Step 5: Documentation
- [x] .env.example

## Verification
- [x] All imports resolve correctly
- [x] No API endpoints changed
- [x] No request/response contracts changed

## Status
✅ COMPLETE

