insert into public.category (name, image)
values ('Schema Test', 'https://placehold.co/400x300.png?text=Schema+Test')
returning id, name, created_at;

insert into public.category (name, image)
values (null, 'https://placehold.co/400x300.png');

insert into public.products (name, image, quantity, price, category_id)
values ('Bad Price', 'https://placehold.co/300x300.png', '1 unit', -5,
  (select id from public.category where name = 'Schema Test'));

insert into public.products (name, image, quantity, price, category_id)
values ('Orphan Item', 'https://placehold.co/300x300.png', '1 unit', 10, 999999);

insert into public.products (name, image, quantity, price, category_id)
values ('Schema Test Item', 'https://placehold.co/300x300.png', '1 unit', 10,
  (select id from public.category where name = 'Schema Test'));

delete from public.category where name = 'Schema Test';

delete from public.products where name = 'Schema Test Item';
delete from public.category where name = 'Schema Test';