# CampusStore Mobile

A campus essentials browsing app built with Expo, React Native and TypeScript. The catalogue is stored in a Supabase (PostgreSQL) database and loaded live, so the campus shop can update products without releasing a new app. It is read-only: no checkout, cart or login.

## Architecture

```text
Expo app (React Native)
   |  supabase-js, project URL + publishable key
   v
Supabase Data API
   |  grants + row level security (read-only)
   v
PostgreSQL: category, products
```

## Schema relationship

One category has many products. products.category_id references category.id with ON DELETE RESTRICT, so a category that still has products cannot be deleted and no product can point to a missing category. Prices are numeric with a nonnegative check; quantity is text because it holds values like "Pack of 5" or "750 ml".

## Setup

1. Clone the repo and run `npm install`.
2. In your own Supabase project, run these in the SQL Editor in order: database/schema.sql, database/seed.sql, database/permissions.sql (database/queries.sql and database/tests.sql are exercises and checks).
3. Copy `.env.example` to `.env` and fill in your project URL and publishable key.
4. Start the app with `npx expo start --clear`.

## Environment variables

```text
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```

Only the publishable key is used. `.env` is git-ignored.

## Security model

- The database password and the secret/service-role key are never used in the app or committed.
- Exposure: only the public schema is available through the Data API.
- Grants: anon and authenticated have SELECT only on category and products. Writes fail before any row is checked.
- RLS: enabled on both tables with a SELECT policy for the public catalogue.
- Guest write test: a PATCH on a product price with the publishable key was denied and the price stayed the same (docs/evidence/api-tests.md).

## Folder tree

```text
campusstore-mobile/
  database/
    schema.sql
    tests.sql
    seed.sql
    queries.sql
    permissions.sql
  docs/evidence/
  utils/
    supabase.ts
  src/
    app/
      _layout.tsx
      (tabs)/
        _layout.tsx
        index.tsx
        explore.tsx
      category/
        [id].tsx
    components/
      CategoryCard.tsx
      ProductCard.tsx
    types/
      category.ts
      product.ts
  .env.example
  .gitignore
  README.md
```

## Navigation flow

Home loads categories from Supabase. Tapping a card runs `router.push` with the category id. The category screen reads the id, then fetches the category (`maybeSingle`) and its products (`eq` on category_id) together with `Promise.all`, and refetches whenever the id changes.

## Test scenarios

1. Home loads the categories from the database; editing a category in Supabase shows after a reload.
2. Missing or wrong configuration shows a readable error on Home.
3. Every populated category shows only its own products in a two-column list.
4. Odd-count categories keep equal-width cards; the header count excludes the layout spacer.
5. A new or edited product in Supabase shows after reopening its category.
6. A valid empty category shows "Nothing here yet".
7. An unknown numeric id shows "Category not found"; a failed request shows a separate error view; loading has its own state.
8. ADD shows a product-specific alert only. Back, tabs and the search preview still work.

## Known limitations

- Product images are temporary placehold.co links. If the network blocks them, cards show a letter fallback instead.
- There is no retry button; reopen the screen or reload the app after a failed request.

## Screenshots

![Home](docs/evidence/a9-live-home.png)
![Odd-count category](docs/evidence/a10-odd-grid.png)
![Empty category](docs/evidence/a10-empty.png)

## Progress

- A1 to A5: local catalogue, navigation, FlatList grid
- A6: database schema
- A7: seed data and SQL queries
- A8: read-only Data API and Postman evidence
- A9: live categories
- A10: live products, local data removed
