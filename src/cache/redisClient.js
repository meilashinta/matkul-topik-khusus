const { createClient } = require('redis');

let redisClient;

/**
 * Singleton Redis client.
 * Ensures we reuse one connection across the application.
 */
function getRedisClient() {
  if (redisClient) {
    return redisClient;
  }

  const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

  redisClient = createClient({ url: redisUrl });
  redisClient.on('error', (err) => {
    // Logging should be replaced with a real logger in production
    // but we keep it simple for this module.
    // eslint-disable-next-line no-console
    console.error('[Redis] Client error', err);
  });

  // Connect lazily: the first call to connect() happens when the app starts.
  // If the connection fails, the error bubbles up to the caller.
  async function connect() {
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }
  }

  redisClient.connectIfNeeded = connect;

  return redisClient;
}

module.exports = {
  getRedisClient,
};
