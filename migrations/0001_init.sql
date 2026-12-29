-- Dar Sulaf store: schema. All money is stored as integer piasters (1 EGP = 100 piasters).

create table if not exists products (
  id text primary key,
  slug text not null unique,
  name_ar text not null,
  name_en text not null,
  tagline_ar text not null default '',
  tagline_en text not null default '',
  description_ar text not null default '',
  description_en text not null default '',
  weight_grams integer not null default 500,
  jar_tone text not null default 'amber',
  -- null price = this jar is ordered on WhatsApp; a price here turns the card into a normal buyable product
  price_piasters integer check (price_piasters is null or price_piasters >= 0),
  is_active integer not null default 1,
  is_featured integer not null default 0,
  stock_quantity integer not null default 0,
  sort_order integer not null default 0,
  created_at text not null default (datetime('now')),
  updated_at text not null default (datetime('now'))
);

create table if not exists orders (
  id text primary key,
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  governorate text not null default '',
  address text not null,
  notes text not null default '',
  payment_method text not null check (payment_method in ('cod','instapay','vodafone_cash')),
  subtotal_piasters integer not null check (subtotal_piasters >= 0),
  shipping_piasters integer not null default 0 check (shipping_piasters >= 0),
  total_piasters integer not null check (total_piasters >= 0),
  status text not null default 'new' check (status in ('new','confirmed','packed','shipped','delivered','cancelled')),
  locale text not null default 'ar',
  created_at text not null default (datetime('now')),
  updated_at text not null default (datetime('now'))
);

create table if not exists order_items (
  id text primary key,
  order_id text not null references orders(id) on delete cascade,
  product_id text not null,
  name_ar text not null,
  name_en text not null,
  unit_price_piasters integer not null check (unit_price_piasters >= 0),
  quantity integer not null check (quantity > 0),
  line_total_piasters integer not null check (line_total_piasters >= 0)
);

create table if not exists settings (
  key text primary key,
  value text not null
);

create table if not exists admin_users (
  email text primary key,
  password_hash text not null,
  salt text not null,
  created_at text not null default (datetime('now'))
);

create index if not exists idx_orders_created on orders (created_at desc);
create index if not exists idx_orders_number on orders (order_number);
create index if not exists idx_order_items_order on order_items (order_id);
create index if not exists idx_products_active on products (is_active, sort_order);
