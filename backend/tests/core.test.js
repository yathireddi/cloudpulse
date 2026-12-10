/**
 * YOUR TESTS: write these after you finish checker.js and incidentService.js.
 *
 * How to mock the HTTP call (no real network in tests):
 *   jest.spyOn(global, 'fetch').mockResolvedValue({ status: 200 });          // success
 *   jest.spyOn(global, 'fetch').mockResolvedValue({ status: 500 });          // wrong status
 *   jest.spyOn(global, 'fetch').mockRejectedValue(Object.assign(new Error('aborted'), { name: 'AbortError' }));
 *   jest.spyOn(global, 'fetch').mockRejectedValue(Object.assign(new Error('fetch failed'), { cause: { code: 'ENOTFOUND' } }));
 *
 * Use tests/helpers/db.js (same as endpoints.test.js) for tests that touch the database.
 * To run a check end to end: const result = await checkEndpoint(endpoint);
 *   await CheckLog.create({ endpointId: endpoint._id, ...result }); await processResult(endpoint._id, result);
 */
describe('Checker', () => {
  test.todo('returns success and the response time when the status matches expectedStatus');
  test.todo('returns success false with a clear error when the status is not the expected one');
  test.todo('handles a timeout (AbortError) without throwing');
  test.todo('handles a DNS failure without throwing');
});

describe('Check logging', () => {
  test.todo('a successful check is saved as a CheckLog with success true');
});

describe('Incident rules', () => {
  test.todo('counts consecutive failures');
  test.todo('opens exactly one incident at the 3rd consecutive failure');
  test.todo('does not open a second incident on the 4th failure');
  test.todo('resolves the incident and resets the counter on the first success');
  test.todo('marks a slow success as Degraded');
});

describe('Uptime aggregation', () => {
  test.todo('computes uptime % and average latency for the last 24 hours only');
});
