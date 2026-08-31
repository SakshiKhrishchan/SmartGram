const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  mobile: { type: String, required: true, trim: true }, address: { type: String, required: true, trim: true },
  role: { type: String, enum: ['CITIZEN', 'ADMIN'], default: 'CITIZEN' }, active: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
