const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, default: 4.0, min: 0, max: 5 },
  deliveryTime: { type: String, default: '25-30 mins' },
  isStudentChoice: { type: Boolean, default: false },
  isLateNight: { type: Boolean, default: false },
  image: { type: String }, // URL
  location: { type: String }, // e.g., "Near Main Gate"
  categories: [{ type: String }] // e.g., ["Indian", "Chinese"]
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', restaurantSchema);