-- placeholder image links are temporary until real product photos are added

insert into public.category (name, image) values
  ('Stationery', 'https://placehold.co/400x300/F4A261/FFFFFF.png?text=Stationery'),
  ('Snacks', 'https://placehold.co/400x300/E76F51/FFFFFF.png?text=Snacks'),
  ('Study Gear', 'https://placehold.co/400x300/2A9D8F/FFFFFF.png?text=Study+Gear'),
  ('Bottles & Mugs', 'https://placehold.co/400x300/457B9D/FFFFFF.png?text=Bottles'),
  ('Room Essentials', 'https://placehold.co/400x300/6D597A/FFFFFF.png?text=Room+Essentials')
on conflict (name) do nothing;

insert into public.products (name, image, quantity, price, category_id)
select v.name, v.image, v.quantity, v.price, c.id
from (values
  ('A4 Ruled Notebook, Spiral Bound', 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Notebook', '200 pages', 95, 'Stationery'),
  ('Blue Gel Pens', 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Gel+Pens', 'Pack of 5', 60, 'Stationery'),
  ('Assorted Colour Sticky Notes', 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Sticky+Notes', '4 pads', 45, 'Stationery'),
  ('Pastel Highlighter Set', 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Highlighters', 'Pack of 4', 80, 'Stationery'),
  ('Roasted Peanut Chikki', 'https://placehold.co/300x300/E76F51/FFFFFF.png?text=Chikki', '100 g', 30, 'Snacks'),
  ('Oats and Honey Granola Bars', 'https://placehold.co/300x300/E76F51/FFFFFF.png?text=Granola', 'Box of 6', 120, 'Snacks'),
  ('Peri Peri Makhana', 'https://placehold.co/300x300/E76F51/FFFFFF.png?text=Makhana', '60 g', 75, 'Snacks'),
  ('Scientific Calculator, 240 Functions', 'https://placehold.co/300x300/2A9D8F/FFFFFF.png?text=Calculator', '1 unit', 650, 'Study Gear'),
  ('Rechargeable Clip-On Reading Lamp', 'https://placehold.co/300x300/2A9D8F/FFFFFF.png?text=Lamp', '1 unit', 499, 'Study Gear'),
  ('Foldable Laptop Stand', 'https://placehold.co/300x300/2A9D8F/FFFFFF.png?text=Laptop+Stand', '1 unit', 799, 'Study Gear'),
  ('Leak Proof Steel Water Bottle', 'https://placehold.co/300x300/457B9D/FFFFFF.png?text=Bottle', '750 ml', 349, 'Bottles & Mugs'),
  ('Insulated Coffee Mug with Lid', 'https://placehold.co/300x300/457B9D/FFFFFF.png?text=Mug', '350 ml', 299, 'Bottles & Mugs'),
  ('Sipper Bottle with Straw', 'https://placehold.co/300x300/457B9D/FFFFFF.png?text=Sipper', '600 ml', 199, 'Bottles & Mugs'),
  ('LED Fairy String Lights', 'https://placehold.co/300x300/6D597A/FFFFFF.png?text=String+Lights', '5 m', 249, 'Room Essentials'),
  ('Foldable Laundry Basket', 'https://placehold.co/300x300/6D597A/FFFFFF.png?text=Laundry+Basket', '40 L', 279, 'Room Essentials'),
  ('Over-Door Hook Rack', 'https://placehold.co/300x300/6D597A/FFFFFF.png?text=Hook+Rack', '6 hooks', 199, 'Room Essentials')
) as v(name, image, quantity, price, category_name)
join public.category c on c.name = v.category_name
where not exists (
  select 1 from public.products p
  where p.name = v.name and p.category_id = c.id
);