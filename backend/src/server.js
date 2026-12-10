require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { startScheduler } = require('./scheduler');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    startScheduler();
  } catch (err) {
    console.error('Failed to start:', err.message);
    process.exit(1);
  }
}

start();
