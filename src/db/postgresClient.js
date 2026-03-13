const { Pool } = require('pg');

let pool;

/**
 * Singleton PostgreSQL pool.
 * Ensures we reuse connections and avoid creating a new pool per request.
 */
function getPostgresPool() {
  if (pool) return pool;

  pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/products',
    // Optional: adjust pool size depending on expected concurrency.
    max: parseInt(process.env.PG_POOL_MAX, 10) || 10,
  });

  pool.on('error', (err) => {
    // eslint-disable-next-line no-console
    console.error('[Postgres] Pool error', err);
  });

  return pool;
}

module.exports = {
  getPostgresPool,
};
