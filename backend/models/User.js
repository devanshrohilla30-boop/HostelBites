const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  hostelName: { type: String, required: true },
  block: { type: String, required: true },
  roomNumber: { type: String, required: true },
  role: { type: String, default: 'student' } // student or admin
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);