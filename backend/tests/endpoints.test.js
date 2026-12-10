const request = require('supertest');
const app = require('../src/app');
const db = require('./helpers/db');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.close);

const valid = { name: 'My API', url: 'https://example.com/health' };

describe('Endpoint CRUD', () => {
  test('creates an endpoint with defaults', async () => {
    const res = await request(app).post('/api/endpoints').send(valid);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      name: 'My API',
      method: 'GET',
      expectedStatus: 200,
      timeoutMs: 5000,
      intervalSeconds: 60,
      isActive: true,
      currentStatus: 'Healthy',
      consecutiveFailures: 0,
    });
  });

  test('lists endpoints', async () => {
    await request(app).post('/api/endpoints').send(valid);
    const res = await request(app).get('/api/endpoints');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('gets one endpoint, 404 when missing, 400 for a bad id', async () => {
    const created = await request(app).post('/api/endpoints').send(valid);
    expect((await request(app).get(`/api/endpoints/${created.body._id}`)).status).toBe(200);
    expect((await request(app).get('/api/endpoints/64b7f0f0f0f0f0f0f0f0f0f0')).status).toBe(404);
    expect((await request(app).get('/api/endpoints/not-an-id')).status).toBe(400);
  });

  test('updates an endpoint', async () => {
    const created = await request(app).post('/api/endpoints').send(valid);
    const res = await request(app).put(`/api/endpoints/${created.body._id}`).send({ name: 'Renamed', isActive: false });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Renamed');
    expect(res.body.isActive).toBe(false);
  });

  test('ignores fields the client must not set', async () => {
    const res = await request(app).post('/api/endpoints').send({ ...valid, currentStatus: 'Down', consecutiveFailures: 9 });
    expect(res.body.currentStatus).toBe('Healthy');
    expect(res.body.consecutiveFailures).toBe(0);
  });

  test('deletes an endpoint', async () => {
    const created = await request(app).post('/api/endpoints').send(valid);
    expect((await request(app).delete(`/api/endpoints/${created.body._id}`)).status).toBe(204);
    expect((await request(app).get(`/api/endpoints/${created.body._id}`)).status).toBe(404);
  });
});

describe('Validation errors', () => {
  const bad = [
    ['missing name', { url: 'https://example.com' }],
    ['invalid url', { name: 'x', url: 'not a url' }],
    ['non-http protocol', { name: 'x', url: 'ftp://example.com' }],
    ['localhost', { name: 'x', url: 'http://localhost:3000' }],
    ['loopback IP', { name: 'x', url: 'http://127.0.0.1/admin' }],
    ['private 192.168 IP', { name: 'x', url: 'http://192.168.1.5' }],
    ['private 10.x IP', { name: 'x', url: 'http://10.0.0.8' }],
    ['cloud metadata IP', { name: 'x', url: 'http://169.254.169.254/latest' }],
    ['IPv6 loopback', { name: 'x', url: 'http://[::1]/' }],
    ['disallowed method', { ...valid, method: 'DELETE' }],
    ['timeout too small', { ...valid, timeoutMs: 10 }],
    ['timeout too large', { ...valid, timeoutMs: 999999 }],
    ['interval too small', { ...valid, intervalSeconds: 1 }],
    ['interval too large', { ...valid, intervalSeconds: 999999 }],
  ];

  test.each(bad)('rejects %s with 400 and details', async (_label, body) => {
    const res = await request(app).post('/api/endpoints').send(body);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
    expect(res.body.details.length).toBeGreaterThan(0);
  });

  test('rejects an invalid update', async () => {
    const created = await request(app).post('/api/endpoints').send(valid);
    const res = await request(app).put(`/api/endpoints/${created.body._id}`).send({ url: 'http://127.0.0.1' });
    expect(res.status).toBe(400);
  });

  test('rejects malformed JSON with 400', async () => {
    const res = await request(app).post('/api/endpoints').set('Content-Type', 'application/json').send('{bad json');
    expect(res.status).toBe(400);
  });
});
