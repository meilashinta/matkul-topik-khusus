const express = require('express');
const { getProductsHandler, getProductByIdHandler } = require('./controllers/productController');
const { getRedisClient } = require('./cache/redisClient');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/products', getProductsHandler);
app.get('/api/products/:id', getProductByIdHandler);

// Health check endpoint
app.get('/health', (_req, res) => res.send({ status: 'ok' }));

// Global error handler (fallback)
app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error('[GlobalErrorHandler]', err);
  const status = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  res.status(status).json({ error: message });
});

async function start() {
  // Ensure Redis is connected before accepting requests.
  const redisClient = getRedisClient();
  try {
    await redisClient.connectIfNeeded();
    // eslint-disable-next-line no-console
    console.log('[App] Redis connected');
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[App] Redis connection failed, continuing without cache', err);
  }

  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`[App] Listening on port ${port}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[App] Failed to start', err);
  process.exit(1);
});

module.exports = app;
