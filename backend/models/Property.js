const mongoose = require('mongoose');
module.exports = mongoose.model('Property', new mongoose.Schema({
  propertyId: { type: String, required: true, unique: true, uppercase: true }, ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerName: { type: String, required: true }, address: { type: String, required: true }, propertyType: { type: String, default: 'Residential' },
  area: { type: Number, min: 0 }, assessmentNumber: { type: String, required: true }, houseTax: { type: Number, default: 0 }, waterTax: { type: Number, default: 0 }, paidHouseTax: { type: Number, default: 0 }, paidWaterTax: { type: Number, default: 0 }
}, { timestamps: true }));
