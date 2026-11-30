export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'A4 Ruled Notebook, Spiral Bound',
    price: 95,
    quantity: '200 pages',
    image: 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Notebook',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Blue Gel Pens',
    price: 60,
    quantity: 'Pack of 5',
    image: 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Gel+Pens',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Assorted Colour Sticky Notes',
    price: 45,
    quantity: '4 pads',
    image: 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Sticky+Notes',
  },
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Roasted Peanut Chikki',
    price: 30,
    quantity: '100 g',
    image: 'https://placehold.co/300x300/E76F51/FFFFFF.png?text=Chikki',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Oats and Honey Granola Bars',
    price: 120,
    quantity: 'Box of 6',
    image: 'https://placehold.co/300x300/E76F51/FFFFFF.png?text=Granola',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Peri Peri Makhana',
    price: 75,
    quantity: '60 g',
    image: 'https://placehold.co/300x300/E76F51/FFFFFF.png?text=Makhana',
  },
  {
    id: 'p7',
    categoryId: 'study-gear',
    name: 'Scientific Calculator, 240 Functions',
    price: 650,
    quantity: '1 unit',
    image: 'https://placehold.co/300x300/2A9D8F/FFFFFF.png?text=Calculator',
  },
  {
    id: 'p8',
    categoryId: 'study-gear',
    name: 'Rechargeable Clip-On Reading Lamp',
    price: 499,
    quantity: '1 unit',
    image: 'https://placehold.co/300x300/2A9D8F/FFFFFF.png?text=Lamp',
  },
  {
    id: 'p9',
    categoryId: 'study-gear',
    name: 'Foldable Laptop Stand',
    price: 799,
    quantity: '1 unit',
    image: 'https://placehold.co/300x300/2A9D8F/FFFFFF.png?text=Laptop+Stand',
  },
  {
    id: 'p10',
    categoryId: 'bottles',
    name: 'Leak Proof Steel Water Bottle',
    price: 349,
    quantity: '750 ml',
    image: 'https://placehold.co/300x300/457B9D/FFFFFF.png?text=Bottle',
  },
  {
    id: 'p11',
    categoryId: 'bottles',
    name: 'Insulated Coffee Mug with Lid',
    price: 299,
    quantity: '350 ml',
    image: 'https://placehold.co/300x300/457B9D/FFFFFF.png?text=Mug',
  },
  {
    id: 'p12',
    categoryId: 'bottles',
    name: 'Sipper Bottle with Straw',
    price: 199,
    quantity: '600 ml',
    image: 'https://placehold.co/300x300/457B9D/FFFFFF.png?text=Sipper',
  },
];