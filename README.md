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