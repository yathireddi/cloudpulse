/**
 * ============ YOUR CODE: getUptimeStats(hours) ============
 *
 * Returns one object per endpoint (the React dashboard reads exactly these keys):
 *   { endpointId: String, name, uptimePercent: Number (0-100, 1 decimal),
 *     avgLatencyMs: Number (rounded), totalChecks: Number }
 *
 * Design: MongoDB aggregation pipeline on CheckLog
 *   1. $match   { checkedAt: { $gte: now - hours } }
 *   2. $group   by endpointId:
 *                 total     = { $sum: 1 }
 *                 successes = { $sum: { $cond: ['$success', 1, 0] } }
 *                 avgLatency= { $avg: '$responseTimeMs' }
 *   3. $lookup  from 'endpoints' to get the name
 *   4. $project uptimePercent = successes / total * 100 (rounded), name, avgLatencyMs, totalChecks
 *
 * Think about (interview questions):
 *   - Should failed checks count in the average latency? Pick one and justify it.
 *   - Why match first, before group? (hint: indexes)
 *   - What does the dashboard show for an endpoint with zero checks?
 *
 * Until you write it, this returns [] so the dashboard still loads.
 */
async function getUptimeStats(hours = 24) {
  return [];
}

module.exports = { getUptimeStats };
