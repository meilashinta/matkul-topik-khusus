const { getRedisClient } = require('../cache/redisClient');
const { findAllProducts, findProductById } = require('../repositories/productRepository');
const { NotFoundError, InternalServerError } = require('../utils/errors');

const CACHE_KEYS = {
  LIST: 'product:list',
  DETAIL: (id) => `product:id:${id}`,
};

// Recommended TTL in seconds (1-5 minutes)
const DEFAULT_TTL_SECONDS = parseInt(process.env.PRODUCT_CACHE_TTL_SECONDS, 10) || 180;

async function _getRedisClient() {
  const client = getRedisClient();
  await client.connectIfNeeded();
  return client;
}

async function getProductList() {
  const client = await _getRedisClient();
  const cacheKey = CACHE_KEYS.LIST;

  try {
    const cached = await client.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    const products = await findAllProducts();
    await client.set(cacheKey, JSON.stringify(products), { EX: DEFAULT_TTL_SECONDS });
    return products;
  } catch (err) {
    // If cache is unavailable, we still want to serve data from DB.
    // Log the cache error but do not expose internal details.
    // eslint-disable-next-line no-console
    console.warn('[ProductService] Redis cache failed, falling back to db', err);
    return await findAllProducts();
  }
}

async function getProductById(id) {
  const client = await _getRedisClient();
  const cacheKey = CACHE_KEYS.DETAIL(id);

  try {
    const cached = await client.get(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (!parsed) {
        throw new NotFoundError(`Product with id ${id} not found`);
      }
      return parsed;
    }

    const product = await findProductById(id);
    await client.set(cacheKey, JSON.stringify(product), { EX: DEFAULT_TTL_SECONDS });
    return product;
  } catch (err) {
    if (err instanceof NotFoundError) {
      throw err;
    }

    // Cache errors should not block the request.
    // eslint-disable-next-line no-console
    console.warn('[ProductService] Redis cache failed, falling back to db', err);
    return findProductById(id);
  }
}

async function invalidateProductCache(id) {
  const client = await _getRedisClient();
  const keys = [CACHE_KEYS.LIST];
  if (id) keys.push(CACHE_KEYS.DETAIL(id));

  try {
    await client.del(keys);
  } catch (err) {
    // Cache invalidation failure should not break business logic.
    // eslint-disable-next-line no-console
    console.warn('[ProductService] Failed to invalidate cache', err);
  }
}

module.exports = {
  getProductList,
  getProductById,
  invalidateProductCache,
};
