/**
 * Checks whether an API endpoint is responding as expected.
 */
async function checkEndpoint(endpoint) {
  const controller = new AbortController();
  const start = Date.now();

  const timeoutMs = endpoint.timeoutMs || 5000;

  const timer = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(endpoint.url, {
      method: endpoint.method || 'GET',
      signal: controller.signal,
      redirect: 'manual'
    });

    const responseTimeMs = Date.now() - start;
    const statusCode = response.status;
    const success = statusCode === endpoint.expectedStatus;

    return {
      statusCode,
      responseTimeMs,
      success,
      error: success
        ? null
        : `Expected ${endpoint.expectedStatus} but got ${statusCode}`
    };

  } catch (err) {
    const responseTimeMs = Date.now() - start;

    let error;

    if (err.name === 'AbortError' || controller.signal.aborted) {
      error = `Timed out after ${timeoutMs} ms`;
    } else {
      error = err.cause?.code || err.message || 'Request failed';
    }

    return {
      statusCode: null,
      responseTimeMs,
      success: false,
      error
    };

  } finally {
    clearTimeout(timer);
  }
}

module.exports = { checkEndpoint };