create table public.category (
  id bigint generated always as identity primary key,
  name text not null unique,
  image text not null,
  created_at timestamptz not null default now()
);

create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  image text not null,
  quantity text not null,
  price numeric(10, 2) not null
    constraint products_price_nonnegative check (price >= 0),
  category_id bigint not null
    constraint products_category_id_fkey
    references public.category (id) on delete restrict,
  created_at timestamptz not null default now()
);

create index products_category_id_idx on public.products (category_id);

alter table public.category enable row level security;
alter table public.products enable row level security;