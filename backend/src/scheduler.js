const cron = require('node-cron');
const Endpoint = require('./models/Endpoint');
const CheckLog = require('./models/CheckLog');
const { checkEndpoint } = require('./services/checker');
const { processResult } = require('./services/incidentService');
const { SCHEDULER_TICK_CRON } = require('./config/constants');

const lastStartedAt = new Map(); // endpointId -> time of its last check start
const inFlight = new Set();      // endpointIds being checked right now
let tickRunning = false;         // true while a tick is still deciding what is due

async function runCheck(endpoint) {
  const id = String(endpoint._id);
  inFlight.add(id);
  lastStartedAt.set(id, Date.now());
  try {
    const result = await checkEndpoint(endpoint); // YOUR code: never throws, returns a result object
    await CheckLog.create({ endpointId: endpoint._id, ...result });
    await processResult(endpoint._id, result);    // YOUR code: failures, incidents, status
  } catch (err) {
    // One bad endpoint must never stop the scheduler
    console.error(`Check failed for ${endpoint.name}:`, err.message);
  } finally {
    inFlight.delete(id);
  }
}

async function tick() {
  if (tickRunning) return; // avoid overlapping ticks
  tickRunning = true;
  try {
    const endpoints = await Endpoint.find({ isActive: true });
    const now = Date.now();
    for (const endpoint of endpoints) {
      const id = String(endpoint._id);
      if (inFlight.has(id)) continue; // avoid overlapping checks of the same endpoint
      const last = lastStartedAt.get(id) || 0;
      if (now - last >= endpoint.intervalSeconds * 1000) {
        runCheck(endpoint); // not awaited: a slow endpoint must not delay the others
      }
    }
  } catch (err) {
    console.error('Scheduler tick failed:', err.message);
  } finally {
    tickRunning = false;
  }
}

function startScheduler() {
  cron.schedule(SCHEDULER_TICK_CRON, tick);
  console.log('Scheduler started');
}

module.exports = { startScheduler, tick };
