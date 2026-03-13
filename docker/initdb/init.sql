-- Initialize products table and seed with sample data

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(12, 2) NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'USD',
  in_stock BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

INSERT INTO products (name, description, price, currency, in_stock)
VALUES
  ('Vintage Leather Wallet', 'Handcrafted leather wallet with multiple card slots.', 49.90, 'USD', true),
  ('Bluetooth Noise-Cancelling Headphones', 'Wireless headphones with active noise cancellation.', 129.99, 'USD', true),
  ('Smart LED Desk Lamp', 'Adjustable desk lamp with touch controls and color modes.', 39.50, 'USD', true)
ON CONFLICT DO NOTHING;
