const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true } // price at time of order
  }],
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['ordered', 'preparing', 'out_for_delivery', 'delivered'], default: 'ordered' },
  deliveryInstructions: { type: String },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  estimatedDeliveryTime: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);