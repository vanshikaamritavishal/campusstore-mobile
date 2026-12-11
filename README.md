# CampusStore Mobile

## Week 1&2: Frontend

A campus essentials browsing app built with Expo, React Native and TypeScript. Students can browse stationery, snacks, study gear, bottles and room essentials. It is a browsing interface only, with no checkout, cart or login.

## Run it

```
npm install
npx expo start
```

## Navigation flow

```text
Root Stack
├── (tabs)               Home and Explore, bottom tab bar
│   └── Home             tap a category card
│        └── router.push('/category/[id]')
└── category/[id]        Category screen with products, header back button
```

## Folder tree

```text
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
  data/
    categories.ts
    products.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

`product.categoryId` points at `category.id`. Price is stored as a number and the ₹ sign is added in the UI.

## Test scenarios

1. Home opens with the header, search box and category grid.
2. Typing in search shows "Searching for: ..."; the ✕ button clears it and disappears.
3. Every category card opens the right category with the right title.
4. Each category only shows its own products, in a two-column list.
5. ADD on any product shows an alert with that product's name.
6. Room Essentials has no products, so it shows the "Nothing here yet" empty state.
7. /category/999 shows "Category not found" and the button returns to Home.
8. Back button and both tabs work from every screen.

## Screenshots

![Home](screenshots/home.jpeg)
![Category](screenshots/category.jpeg)
![Empty category](screenshots/empty-category.jpeg)
![Invalid id](screenshots/invalid-id.jpeg)

## Progress

- A1: static home shell
- A2: controlled search and data-driven category grid
- A3: stack and tabs with a dynamic category screen
- A4: typed products, filtering and ProductCard
- A5: FlatList catalog with empty and not-found states

## Week 3: Backend

### Assignment 6: Database schema

- Supabase project created, tables defined in database/schema.sql
- category: generated id (primary key), unique non-null name, non-null image, created_at
- products: generated id, name, image, quantity (text), price numeric(10,2) with a nonnegative check, category_id foreign key
- Relationship: one category has many products. products.category_id references category.id with ON DELETE RESTRICT, so a category that still has products cannot be deleted
- RLS is enabled on both tables and no policies exist yet
- database/tests.sql shows a null name, a negative price and an invalid category being rejected
- screenshots added in database/docs/evidence folder

### Assignment 7: Seed data and queries

- 5 campus categories and 16 products in database/seed.sql; category ids are resolved by name, so nothing assumes sequential ids
- One category and one product (Room Essentials, LED Fairy String Lights) were added by hand in the Table Editor; the seed file skips rows that already exist, so running it twice creates no duplicates
- Image links are temporary placeholders
- database/queries.sql covers list, filter by category, ILIKE search, price filter and sort, JOIN, COUNT with GROUP BY (left join, so empty categories show 0) and a targeted UPDATE
- Odd-count categories: Snacks, Study Gear, Bottles & Mugs and Room Essentials have 3 products each
- screenshots added in database/docs/evidence folder

Query results: all categories 5, all products 16, Snacks 3, ILIKE "bottle" 2, price under 100 gives 6, targeted update changed 1 row.

### Assignment 8: Secure Data API

- The app uses only the project URL and the publishable key. The database password and the secret/service-role key never go in the client, because anything in a mobile bundle can be extracted, and the secret key bypasses every security rule.
- Three separate layers protect the data:
  - Exposure: the public schema is available through the Data API, so tables can be reached over HTTP at all.
  - Privileges (grants): anon and authenticated have SELECT only on category and products, so INSERT, UPDATE and DELETE fail before any row is looked at.
  - Row policies (RLS): both tables have RLS enabled and a SELECT policy that makes the catalogue publicly readable.
- The publishable key only identifies the project and its role; it does not grant extra power. What a client can do is decided by grants and policies.
- A SQL Editor query does not prove public access, because the editor runs as a privileged role. Postman with the publishable key does.
- Policies and grants are in database/permissions.sql; test evidence is in docs/evidence/api-tests.md. The guest PATCH was denied and the price stayed the same.

### Assignment 9: Live categories

- Home now loads categories from Supabase with supabase-js, using the project URL and publishable key from EXPO_PUBLIC variables (.env is ignored, .env.example has blank placeholders)
- utils/supabase.ts returns null when configuration is missing, and Home shows a readable message instead of crashing
- Category type moved to src/types/category.ts; numeric database ids are converted to strings before navigation
- useEffect runs once on mount, selects only id, name and image, and ignores the response if the screen unmounted first
- Loading, request error and empty states are separate; the grid still uses the reusable CategoryCard
- Known limitation at this milestone: the category screen still uses the local product arrays from Assignment 5, with ids aligned to the seeded database ids. Live products arrive in Assignment 10.
