/*
THIS FILE CAN BE DELETED ONCE THE APPLICATION IS FULLY DEPLOYED AND TESTED
KEEPING SCRIPTS HERE AS A SHORTCUT TO COPY/PASTE FOR TESTING
*/

-- show the total number of items in categories
SELECT COUNT(*) AS category_count FROM public.categories;

-- show the total number of items in flavors
SELECT COUNT(*) AS flavor_count FROM public.flavors;

-- show details of these columns
SELECT flavor_id, flavor_name, calories, fat_grams, sugar_grams,
       price, stock_quantity, availability_status
-- from flavors
FROM public.flavors
-- sorted by the flavor_id
ORDER BY flavor_id;

-- show testuser's orders and the flavors in each order.
-- testing multiple table joins here
SELECT o.order_id, o.order_date, f.flavor_name, oi.quantity
FROM public.customer_info AS c
JOIN public.orders AS o ON o.customer_id = c.customer_id
JOIN public.order_items AS oi ON oi.order_id = o.order_id
JOIN public.flavors AS f ON f.flavor_id = oi.flavor_id
WHERE c.email = 'testuser@example.com'
ORDER BY o.order_date, oi.order_item_id;