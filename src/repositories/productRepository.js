const { getPostgresPool } = require('../db/postgresClient');
const { normalizeProduct } = require('../models/productModel');
const { InternalServerError, NotFoundError } = require('../utils/errors');

const TABLE_NAME = 'products';

async function findAllProducts() {
  const pool = getPostgresPool();

  const query = `
    SELECT id, name, description, price, currency, in_stock, created_at, updated_at
    FROM ${TABLE_NAME}
    ORDER BY name ASC
  `;

  try {
    const { rows } = await pool.query(query);
    return rows.map(normalizeProduct);
  } catch (err) {
    throw new InternalServerError('Failed to fetch product list');
  }
}

async function findProductById(id) {
  const pool = getPostgresPool();

  const query = `
    SELECT id, name, description, price, currency, in_stock, created_at, updated_at
    FROM ${TABLE_NAME}
    WHERE id = $1
    LIMIT 1
  `;

  try {
    const { rows } = await pool.query(query, [id]);
    if (rows.length === 0) {
      throw new NotFoundError(`Product with id ${id} not found`);
    }
    return normalizeProduct(rows[0]);
  } catch (err) {
    if (err instanceof NotFoundError) {
      throw err;
    }
    throw new InternalServerError('Failed to fetch product by id');
  }
}

module.exports = {
  findAllProducts,
  findProductById,
};
