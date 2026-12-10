const mongoose = require('mongoose');
const { ALLOWED_METHODS } = require('../config/constants');

const endpointSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    url: { type: String, required: true, trim: true },
    method: { type: String, enum: ALLOWED_METHODS, default: 'GET' },
    expectedStatus: { type: Number, default: 200, min: 100, max: 599 },
    timeoutMs: { type: Number, default: 5000 },
    intervalSeconds: { type: Number, default: 60 },
    isActive: { type: Boolean, default: true },
    currentStatus: { type: String, enum: ['Healthy', 'Degraded', 'Down'], default: 'Healthy' },
    consecutiveFailures: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Endpoint', endpointSchema);
