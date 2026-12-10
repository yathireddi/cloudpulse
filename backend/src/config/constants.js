module.exports = {
  FAILURE_THRESHOLD: 3, // consecutive failures that open an incident
  LATENCY_THRESHOLD_MS: Number(process.env.LATENCY_THRESHOLD_MS) || 1000,
  SCHEDULER_TICK_CRON: '*/5 * * * * *', // every 5 seconds (node-cron supports a seconds field)
  CHECKLOG_TTL_SECONDS: 7 * 24 * 60 * 60,
  ALLOWED_METHODS: ['GET', 'HEAD', 'POST'],
  LIMITS: {
    timeoutMs: { min: 500, max: 30000 },
    intervalSeconds: { min: 10, max: 3600 },
  },
};
