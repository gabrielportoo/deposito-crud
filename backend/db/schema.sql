CREATE TABLE IF NOT EXISTS app_user (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS category (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS supplier (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  cnpj TEXT,
  phone TEXT,
  email TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT UNIQUE,
  unit TEXT NOT NULL,
  base_price NUMERIC(12,2) NOT NULL DEFAULT 0,
  stock_qty NUMERIC(14,3) NOT NULL DEFAULT 0,
  min_stock NUMERIC(14,3) NOT NULL DEFAULT 0,
  category_id INT REFERENCES category(id) ON DELETE SET NULL,
  supplier_id INT REFERENCES supplier(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock_movement (
  id SERIAL PRIMARY KEY,
  product_id INT NOT NULL REFERENCES product(id) ON DELETE CASCADE,
  movement_type TEXT NOT NULL CHECK (movement_type IN ('IN','OUT')),
  quantity NUMERIC(14,3) NOT NULL CHECK (quantity > 0),
  note TEXT,
  created_by INT REFERENCES app_user(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
