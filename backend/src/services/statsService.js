
const CheckLog = require('../models/CheckLog');

async function getUptimeStats(hours = 24) {
  try {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);

    const stats = await CheckLog.aggregate([
      {
        $match: {
          checkedAt: { $gte: since }
        }
      },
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
      {
        $lookup: {
          from: 'endpoints',
          localField: '_id',
          foreignField: '_id',
          as: 'endpoint'
        }
      },
      {
        $unwind: {
          path: '$endpoint',
          preserveNullAndEmptyArrays: false
        }
      },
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
  } catch (error) {
    console.error('Error calculating uptime statistics:', error);
    throw error;
  }
}

module.exports = { getUptimeStats };
