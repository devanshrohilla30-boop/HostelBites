# HostelBites 🍽️

A niche food delivery platform connecting hostel students to nearby local restaurants.

## Features

- **User Authentication**: JWT-based login/signup with hostel details
- **Restaurant Discovery**: Browse restaurants with filters (Late Night, Fast Delivery)
- **Menu Browsing**: Interactive menu with categories
- **Smart Cart**: Real-time cart updates with slide-in drawer
- **Order Tracking**: Live progress tracking with animated status bar
- **Responsive Design**: Modern UI with Tailwind CSS and Framer Motion animations

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Framer Motion
- Redux Toolkit
- React Router

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hostelBites
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm run seed  # Populate database with sample data
   npm run dev   # Start backend server on port 5000
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start    # Start frontend on port 3000
   ```

4. **Environment Variables**
   Create `.env` file in backend directory:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/hostelbites
   JWT_SECRET=your_jwt_secret
   ```

## API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Restaurants
- `GET /api/restaurants` - Get all restaurants (with filters)
- `GET /api/restaurants/:id` - Get restaurant details

### Foods
- `GET /api/foods` - Get all food items
- `GET /api/foods?restaurantId=:id` - Get menu for restaurant

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status

## Project Structure

```
hostelBites/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Food.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── foodRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── CartDrawer.js
    │   ├── pages/
    │   │   ├── Auth.js
    │   │   ├── RestaurantList.js
    │   │   ├── MenuPage.js
    │   │   ├── CheckoutPage.js
    │   │   └── TrackingPage.js
    │   ├── features/
    │   │   ├── authSlice.js
    │   │   └── cartSlice.js
    │   ├── store.js
    │   └── App.js
    └── tailwind.config.js
```

## Features Overview

### Smart Features
- **Distance-based sorting** (mock implementation)
- **Late Night filter** for restaurants open after 11 PM
- **Student Budget Meals** tag for affordable options
- **Real-time cart updates** with smooth animations

### UI/UX Highlights
- **Gradient color scheme**: Orange to Red (#FF4E50 → #F9D423)
- **Glass effects** and rounded corners
- **Framer Motion animations**: Page transitions, cart animations, tracking progress
- **Responsive design** for mobile and desktop

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.