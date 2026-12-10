
const Endpoint = require('../models/Endpoint');
const Incident = require('../models/Incident');

const {
  FAILURE_THRESHOLD,
  LATENCY_THRESHOLD_MS
} = require('../config/constants');

async function processResult(endpointId, result) {
  // Find the endpoint
  const endpoint = await Endpoint.findById(endpointId);

  // Stop if the endpoint was deleted
  if (!endpoint) {
    return;
  }

  // Find an existing open incident
  let openIncident = await Incident.findOne({
    endpointId,
    status: 'open'
  });

  if (!result.success) {
    // Increase consecutive failures
    endpoint.consecutiveFailures += 1;

    if (endpoint.consecutiveFailures >= FAILURE_THRESHOLD) {
      endpoint.currentStatus = 'Down';

      if (!openIncident) {
        // Create a new incident
        openIncident = await Incident.create({
          endpointId,
          failureCount: endpoint.consecutiveFailures,
          status: 'open'
        });
      } else {
        // Update the existing incident
        openIncident.failureCount = endpoint.consecutiveFailures;
        await openIncident.save();
      }
    }
  } else {
    // Reset failures after a successful check
    endpoint.consecutiveFailures = 0;

    // Resolve an existing incident
    if (openIncident) {
      openIncident.status = 'resolved';
      openIncident.resolvedAt = new Date();
      await openIncident.save();
    }

    // Update endpoint status
    endpoint.currentStatus =
      result.responseTimeMs > LATENCY_THRESHOLD_MS
        ? 'Degraded'
        : 'Healthy';
  }

  // Save endpoint changes
  await endpoint.save();
}

module.exports = { processResult };
