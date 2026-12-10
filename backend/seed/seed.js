// Demo data: wipes endpoints, logs and incidents, then adds one healthy and one failing endpoint.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Endpoint = require('../src/models/Endpoint');
const CheckLog = require('../src/models/CheckLog');
const Incident = require('../src/models/Incident');

async function seed() {
  await connectDB(process.env.MONGODB_URI);
  await Promise.all([Endpoint.deleteMany({}), CheckLog.deleteMany({}), Incident.deleteMany({})]);

  await Endpoint.create([
    {
      name: 'Healthy demo API',
      url: 'https://jsonplaceholder.typicode.com/posts/1',
      method: 'GET',
      expectedStatus: 200,
      timeoutMs: 5000,
      intervalSeconds: 10,
    },
    {
      name: 'Failing demo API (always 500)',
      url: 'https://httpbin.org/status/500',
      method: 'GET',
      expectedStatus: 200,
      timeoutMs: 5000,
      intervalSeconds: 10,
    },
  ]);

  console.log('Seeded 2 endpoints. Start the server and watch the failing one open an incident.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
