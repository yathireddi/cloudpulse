const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  endpointId: { type: mongoose.Schema.Types.ObjectId, ref: 'Endpoint', required: true },
  startedAt: { type: Date, default: Date.now },
  resolvedAt: { type: Date, default: null },
  status: { type: String, enum: ['open', 'resolved'], default: 'open' },
  failureCount: { type: Number, default: 0 },
});

incidentSchema.index({ endpointId: 1, status: 1 });

module.exports = mongoose.model('Incident', incidentSchema);
