select * from public.category order by id;
select * from public.products order by id;

select p.id, p.name, p.quantity, p.price
from public.products p
where p.category_id = (select id from public.category where name = 'Snacks')
order by p.name;

select id, name, price from public.products where name ilike '%bottle%';

select id, name, price from public.products where price < 100 order by price asc;
select id, name, price from public.products order by price asc;

select p.id, p.name, c.name as category, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

select c.name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.name;

update public.products
set image = 'https://placehold.co/300x300/F4A261/FFFFFF.png?text=Notebook+v2'
where name = 'A4 Ruled Notebook, Spiral Bound'
  and category_id = (select id from public.category where name = 'Stationery')
returning id, name, image;

select id, name, image from public.products where name = 'A4 Ruled Notebook, Spiral Bound';