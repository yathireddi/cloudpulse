const net = require('net');
const { ALLOWED_METHODS, LIMITS } = require('../config/constants');

function isPrivateIPv4(ip) {
  const [a, b] = ip.split('.').map(Number);
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

function isPrivateIPv6(ip) {
  const v = ip.toLowerCase();
  return (
    v === '::1' ||
    v === '::' ||
    v.startsWith('fc') ||
    v.startsWith('fd') ||
    v.startsWith('fe80') ||
    v.startsWith('::ffff:') // IPv4-mapped addresses: block to be safe
  );
}

// Blocks localhost, internal names and private IP literals (basic SSRF protection)
function isBlockedHost(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (host === 'localhost' || host.endsWith('.localhost')) return true;
  if (host.endsWith('.local') || host.endsWith('.internal')) return true;
  if (net.isIPv4(host)) return isPrivateIPv4(host);
  if (net.isIPv6(host)) return isPrivateIPv6(host);
  return false;
}

function validateUrl(value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return 'url must be a valid URL';
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) return 'url must start with http:// or https://';
  if (isBlockedHost(parsed.hostname)) return 'url points to a private or internal address, which is not allowed';
  return null;
}

function inRange(value, { min, max }) {
  return Number.isInteger(value) && value >= min && value <= max;
}

// Returns an array of error messages. Empty array = valid.
function validateEndpointInput(data) {
  const errors = [];

  if (typeof data.name !== 'string' || data.name.trim() === '') errors.push('name is required');
  else if (data.name.length > 100) errors.push('name must be 100 characters or fewer');

  if (typeof data.url !== 'string' || data.url.trim() === '') errors.push('url is required');
  else {
    const urlError = validateUrl(data.url.trim());
    if (urlError) errors.push(urlError);
  }

  if (data.method !== undefined && !ALLOWED_METHODS.includes(data.method)) {
    errors.push(`method must be one of: ${ALLOWED_METHODS.join(', ')}`);
  }
  if (data.expectedStatus !== undefined && !inRange(data.expectedStatus, { min: 100, max: 599 })) {
    errors.push('expectedStatus must be an integer between 100 and 599');
  }
  if (data.timeoutMs !== undefined && !inRange(data.timeoutMs, LIMITS.timeoutMs)) {
    errors.push(`timeoutMs must be an integer between ${LIMITS.timeoutMs.min} and ${LIMITS.timeoutMs.max}`);
  }
  if (data.intervalSeconds !== undefined && !inRange(data.intervalSeconds, LIMITS.intervalSeconds)) {
    errors.push(
      `intervalSeconds must be an integer between ${LIMITS.intervalSeconds.min} and ${LIMITS.intervalSeconds.max}`
    );
  }
  if (data.isActive !== undefined && typeof data.isActive !== 'boolean') errors.push('isActive must be true or false');

  return errors;
}

module.exports = { validateEndpointInput, validateUrl, isBlockedHost };
