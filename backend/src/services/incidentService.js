
const Endpoint = require('../models/Endpoint');
const Incident = require('../models/Incident');

const {
  FAILURE_THRESHOLD,
  LATENCY_THRESHOLD_MS
} = require('../config/constants');

async function processResult(endpointId, result) {
  const endpoint = await Endpoint.findById(endpointId);

  // Stop if the endpoint was deleted.
  if (!endpoint) return;

  let openIncident = await Incident.findOne({
    endpointId,
    status: 'open'
  });

  if (!result.success) {
    endpoint.consecutiveFailures += 1;

    if (endpoint.consecutiveFailures >= FAILURE_THRESHOLD) {
      endpoint.currentStatus = 'Down';

      if (!openIncident) {
        openIncident = await Incident.create({
          endpointId,
          failureCount: endpoint.consecutiveFailures,
          status: 'open'
        });
      } else {
        openIncident.failureCount = endpoint.consecutiveFailures;
        await openIncident.save();
      }
    }
  } else {
    endpoint.consecutiveFailures = 0;

    if (openIncident) {
      openIncident.status = 'resolved';
      openIncident.resolvedAt = new Date();
      await openIncident.save();
    }

    endpoint.currentStatus =
      result.responseTimeMs > LATENCY_THRESHOLD_MS
        ? 'Degraded'
        : 'Healthy';
  }

  await endpoint.save();
}

module.exports = { processResult };
