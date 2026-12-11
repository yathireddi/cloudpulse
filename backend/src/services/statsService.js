
const CheckLog = require('../models/CheckLog');

async function getUptimeStats(hours = 24) {
  const since = new Date(Date.now() - hours * 60 * 60 * 1000);

  const stats = await CheckLog.aggregate([
    // 1. Get records from the requested time period
    {
      $match: {
        checkedAt: { $gte: since }
      }
    },

    // 2. Group checks by endpoint
    {
      $group: {
        _id: '$endpointId',
        total: { $sum: 1 },
        successes: {
          $sum: {
            $cond: ['$success', 1, 0]
          }
        },
        avgLatency: {
          $avg: '$responseTimeMs'
        }
      }
    },

    // 3. Get endpoint names
    {
      $lookup: {
        from: 'endpoints',
        localField: '_id',
        foreignField: '_id',
        as: 'endpoint'
      }
    },
    {
      $unwind: '$endpoint'
    },

    // 4. Format dashboard response
    {
      $project: {
        _id: 0,
        endpointId: { $toString: '$_id' },
        name: '$endpoint.name',
        uptimePercent: {
          $round: [
            {
              $multiply: [
                { $divide: ['$successes', '$total'] },
                100
              ]
            },
            1
          ]
        },
        avgLatencyMs: {
          $round: [
            { $ifNull: ['$avgLatency', 0] },
            0
          ]
        },
        totalChecks: '$total'
      }
    }
  ]);

  return stats;
}

module.exports = { getUptimeStats };
