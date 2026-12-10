const Incident = require('../models/Incident');
const AppError = require('../utils/AppError');
const { getUptimeStats } = require('../services/statsService');

exports.listIncidents = async (req, res) => {
  const filter = {};
  if (req.query.status !== undefined) {
    if (!['open', 'resolved'].includes(req.query.status)) throw new AppError(400, 'status must be open or resolved');
    filter.status = req.query.status;
  }
  const incidents = await Incident.find(filter).sort({ startedAt: -1 }).limit(100).populate('endpointId', 'name url');
  res.json(incidents);
};

exports.stats = async (req, res) => {
  res.json(await getUptimeStats(24));
};
