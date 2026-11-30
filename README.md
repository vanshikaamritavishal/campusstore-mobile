# CampusStore Mobile

A campus essentials browsing app built with Expo, React Native and TypeScript. Students can look through stationery, snacks, study gear and more. It is browsing only, there is no checkout.

## Assignment 1: Home shell
- Header with app name, tagline and campus location (flexDirection: row)
- Search TextInput (static for now)
- ScrollView with the "Shop by Category" title and intro text
- Styles in StyleSheet.create, screen wrapped in SafeAreaView

## Run it
```
npm install
npx expo start
```


## Assignment 2: Search state and category grid
- Search box is now controlled with useState, with a clear button that only shows when there is text
- "Searching for: ..." preview appears when the trimmed text is not empty (no filtering yet)
- Category type and local categories array in src/data/categories.ts
- Reusable CategoryCard component with a typed onPress callback, rendered with categories.map
- Tapping a card shows an alert with the category name


## Assignment 3: Category navigation
- Root layout is a Stack, with the Home and Explore tabs living in src/app/(tabs)
- One dynamic screen at src/app/category/[id].tsx instead of a file per category
- Home uses useRouter().push with the category id as a param
- The category screen finds the category with find() and sets the header title with category?.name ?? 'Category'
- An unknown id such as /category/999 shows "Category not found" with a Back to Home button


## Assignment 4: Products and reusable cards
- Product type and 12 products in src/data/products.ts, each linked to a category through categoryId
- Reusable ProductCard with typed props (product, onAdd)
- Category screen filters with products.filter and renders ProductCard with map
- ADD shows an alert with the product name saying the cart is coming soon (no cart state)
- Unknown category handling from A3 is still there