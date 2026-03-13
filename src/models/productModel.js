/**
 * Product model (DTO)
 *
 * This module defines the shape of product data that flows through the
 * application layers. It is intentionally simple to avoid coupling to a
 * specific ORM/driver.
 */

function normalizeProduct(row) {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    currency: row.currency,
    inStock: Boolean(row.in_stock),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

module.exports = {
  normalizeProduct,
};
