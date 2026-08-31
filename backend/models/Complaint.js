const mongoose = require('mongoose');
module.exports = mongoose.model('Complaint', new mongoose.Schema({
  complaintId: { type: String, required: true, unique: true }, userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, category: { type: String, required: true }, subject: { type: String, required: true }, description: { type: String, required: true }, location: String,
  priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], default: 'MEDIUM' }, status: { type: String, enum: ['SUBMITTED','UNDER REVIEW','IN PROGRESS','RESOLVED','REJECTED'], default: 'SUBMITTED' }, response: String
}, { timestamps: true }));
