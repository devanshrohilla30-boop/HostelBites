const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String }, // URL
  category: { type: String, required: true },
  description: { type: String },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  isStudentBudget: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Food', foodSchema);