export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://placehold.co/400x300/F4A261/FFFFFF.png?text=Stationery',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: 'https://placehold.co/400x300/E76F51/FFFFFF.png?text=Snacks',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://placehold.co/400x300/2A9D8F/FFFFFF.png?text=Study+Gear',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'https://placehold.co/400x300/457B9D/FFFFFF.png?text=Bottles',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://placehold.co/400x300/6D597A/FFFFFF.png?text=Room+Essentials',
  },
];