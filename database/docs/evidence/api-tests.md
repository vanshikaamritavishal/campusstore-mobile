# API test evidence (Assignment 8)

Base URL: https://<project-ref>.supabase.co/rest/v1
Header used: apikey: <publishable key, redacted>

| Request | Status | Result |
|---|---|---|
| GET /category?select=* | 200 | 5 rows |
| GET /products?select=* | 200 | 16 rows |
| GET /products?category_id=eq.<id> | 200 | 3 rows, all in that category |
| GET /products?price=lt.100&order=price.asc | 200 | 6 rows, cheapest first |
| PATCH /products?id=eq.<id> {"price": <same price>} | 401 | permission denied for table products |
| GET /products?id=eq.<id> after the PATCH | 200 | price unchanged |

Screenshots: a8-postman-get.png, a8-postman-patch-denied.png, a8-grants-policies.png