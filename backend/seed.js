const mongoose = require('mongoose');
const config = require('./config');
const Restaurant = require('./models/Restaurant');
const Food = require('./models/Food');

mongoose.connect(config.mongoUri)
    .then(async () => {
        console.log("Seed: Connected to MongoDB");

        // Clear existing data
        await Restaurant.deleteMany({});
        await Food.deleteMany({});

        const sampleRestaurants = [
            {
                name: "Spicy Bites",
                rating: 4.2,
                deliveryTime: "20-25 mins",
                isStudentChoice: true,
                isLateNight: true,
                image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500",
                location: "Near Main Gate",
                categories: ["Indian", "Chinese"]
            },
            {
                name: "Pizza Corner",
                rating: 4.5,
                deliveryTime: "15-20 mins",
                isStudentChoice: false,
                isLateNight: false,
                image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500",
                location: "Opposite Library",
                categories: ["Italian", "Pizza"]
            },
            {
                name: "Burger Hub",
                rating: 4.0,
                deliveryTime: "25-30 mins",
                isStudentChoice: true,
                isLateNight: true,
                image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500",
                location: "Near Hostel Block A",
                categories: ["American", "Burgers"]
            }
        ];

        const restaurants = await Restaurant.insertMany(sampleRestaurants);
        console.log("✅ Restaurants seeded!");

        const sampleFoods = [
            {
                name: "Margherita Pizza",
                price: 299,
                description: "Classic pizza with tomato sauce and mozzarella.",
                image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500",
                category: "Pizza",
                restaurant: restaurants[1]._id,
                isStudentBudget: true
            },
            {
                name: "Veg Burger",
                price: 149,
                description: "Crispy patty with fresh lettuce and secret sauce.",
                image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500",
                category: "Burgers",
                restaurant: restaurants[2]._id,
                isStudentBudget: true
            },
            {
                name: "Paneer Butter Masala",
                price: 249,
                description: "Creamy paneer curry with butter and spices.",
                image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500",
                category: "Indian",
                restaurant: restaurants[0]._id,
                isStudentBudget: false
            },
            {
                name: "Chicken Biryani",
                price: 199,
                description: "Aromatic rice dish with tender chicken.",
                image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
                category: "Indian",
                restaurant: restaurants[0]._id,
                isStudentBudget: true
            },
            {
                name: "Pasta Alfredo",
                price: 349,
                description: "Creamy white sauce pasta with Italian herbs.",
                image: "https://images.unsplash.com/photo-1645112481338-356247950584?w=500",
                category: "Pasta",
                restaurant: restaurants[1]._id,
                isStudentBudget: false
            }
        ];

        await Food.insertMany(sampleFoods);
        console.log("✅ Foods seeded!");
        process.exit();
    })
    .catch(err => console.log(err));

