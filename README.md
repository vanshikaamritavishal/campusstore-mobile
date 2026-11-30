# CampusStore Mobile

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
