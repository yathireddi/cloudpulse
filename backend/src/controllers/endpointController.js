const mongoose = require('mongoose');
const Endpoint = require('../models/Endpoint');
const CheckLog = require('../models/CheckLog');
const Incident = require('../models/Incident');
const AppError = require('../utils/AppError');
const { validateEndpointInput } = require('../utils/validators');

const WRITABLE_FIELDS = ['name', 'url', 'method', 'expectedStatus', 'timeoutMs', 'intervalSeconds', 'isActive'];

// Only copy fields the client is allowed to set (stops them writing currentStatus etc.)
function pickWritable(body = {}) {
  const data = {};
  for (const key of WRITABLE_FIELDS) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  if (typeof data.name === 'string') data.name = data.name.trim();
  if (typeof data.url === 'string') data.url = data.url.trim();
  return data;
}

function assertValidId(id) {
  if (!mongoose.isValidObjectId(id)) throw new AppError(400, 'Invalid endpoint id');
}

async function findOrThrow(id) {
  assertValidId(id);
  const endpoint = await Endpoint.findById(id);
  if (!endpoint) throw new AppError(404, 'Endpoint not found');
  return endpoint;
}

exports.create = async (req, res) => {
  const data = pickWritable(req.body);
  const errors = validateEndpointInput(data);
  if (errors.length) throw new AppError(400, 'Validation failed', errors);
  const endpoint = await Endpoint.create(data);
  res.status(201).json(endpoint);
};

exports.list = async (req, res) => {
  const endpoints = await Endpoint.find().sort({ createdAt: -1 });
  res.json(endpoints);
};

exports.getOne = async (req, res) => {
  res.json(await findOrThrow(req.params.id));
};

exports.update = async (req, res) => {
  const endpoint = await findOrThrow(req.params.id);
  const data = pickWritable(req.body);
  // Validate the final result (existing values + changes), not just the changes
  const merged = { ...endpoint.toObject(), ...data };
  const errors = validateEndpointInput(merged);
  if (errors.length) throw new AppError(400, 'Validation failed', errors);
  Object.assign(endpoint, data);
  await endpoint.save();
  res.json(endpoint);
};

exports.remove = async (req, res) => {
  const endpoint = await findOrThrow(req.params.id);
  await Promise.all([
    CheckLog.deleteMany({ endpointId: endpoint._id }),
    Incident.deleteMany({ endpointId: endpoint._id }),
  ]);
  await endpoint.deleteOne();
  res.status(204).send();
};

exports.logs = async (req, res) => {
  const endpoint = await findOrThrow(req.params.id);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 200);
  const logs = await CheckLog.find({ endpointId: endpoint._id }).sort({ checkedAt: -1 }).limit(limit);
  res.json(logs);
};
