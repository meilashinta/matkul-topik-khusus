const { getProductList, getProductById } = require('../services/productService');
const { NotFoundError, BadRequestError } = require('../utils/errors');

async function getProductsHandler(req, res) {
  try {
    const products = await getProductList();
    return res.json({ data: products });
  } catch (err) {
    // Unexpected errors
    // eslint-disable-next-line no-console
    console.error('[ProductController] getProductsHandler', err);
    return res.status(500).json({ error: 'Failed to fetch products' });
  }
}

async function getProductByIdHandler(req, res) {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: 'Product id is required' });
  }

  try {
    const product = await getProductById(id);
    return res.json({ data: product });
  } catch (err) {
    if (err instanceof NotFoundError) {
      return res.status(err.statusCode).json({ error: err.message });
    }

    // eslint-disable-next-line no-console
    console.error('[ProductController] getProductByIdHandler', err);
    return res.status(500).json({ error: 'Failed to fetch product' });
  }
}

module.exports = {
  getProductsHandler,
  getProductByIdHandler,
};
