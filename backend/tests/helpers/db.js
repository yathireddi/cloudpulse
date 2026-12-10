const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;

exports.connect = async () => {
  mongod = await MongoMemoryServer.create(); // temporary in-memory MongoDB, nothing touches Atlas
  await mongoose.connect(mongod.getUri(), {
  runtimeAdapters: {
    os: require('os')
  }
});
};

exports.clear = async () => {
  for (const collection of Object.values(mongoose.connection.collections)) {
    await collection.deleteMany({});
  }
};

exports.close = async () => {
  await mongoose.disconnect();
  await mongod.stop();
};
