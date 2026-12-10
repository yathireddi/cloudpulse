const mongoose = require('mongoose');
const { CHECKLOG_TTL_SECONDS } = require('../config/constants');

const checkLogSchema = new mongoose.Schema({
  endpointId: { type: mongoose.Schema.Types.ObjectId, ref: 'Endpoint', required: true },
  statusCode: { type: Number, default: null },
  responseTimeMs: { type: Number, default: null },
  success: { type: Boolean, required: true },
  error: { type: String, default: null },
  checkedAt: { type: Date, default: Date.now },
});

// Mongo deletes a document automatically once checkedAt is older than 7 days (TTL index)
checkLogSchema.index({ checkedAt: 1 }, { expireAfterSeconds: CHECKLOG_TTL_SECONDS });
// Speeds up "latest logs for one endpoint" and the 24h aggregation
checkLogSchema.index({ endpointId: 1, checkedAt: -1 });

module.exports = mongoose.model('CheckLog', checkLogSchema);
