-- Cloud 9 starting data: inserts only missing categories and flavors
-- Safe to rerun: ON CONFLICT DO NOTHING preserves existing rows and inventory
-- Run with psql after schema.sql (or against an existing compatible database)
\set ON_ERROR_STOP on
\connect pigs_scream_ice_cream

BEGIN;

INSERT INTO public.categories (category_name)
VALUES
    ('Caramel'),
    ('Caramel / Mix-in'),
    ('Chocolate'),
    ('Chocolate / Mint'),
    ('Chocolate / Toffee'),
    ('Classic'),
    ('Coffee'),
    ('Dessert-inspired'),
    ('Fruit'),
    ('Mix-in'),
    ('Nut'),
    ('Sherbet') 
ON CONFLICT (category_name) DO NOTHING;

INSERT INTO public.flavors (
    flavor_id, flavor_name, category_id, description, calories,
    fat_grams, sugar_grams, ingredients, allergens, availability_status
)
SELECT
    src.flavor_id,
    src.flavor_name,
    c.category_id,
    src.description,
    src.calories,
    src.fat_grams,
    src.sugar_grams,
    src.ingredients,
    src.allergens,
    src.availability_status
FROM (
    VALUES
    ('PS-001', 'Vanilla Dream', 'Classic', 'Creamy classic vanilla with a smooth finish.', 210, 11.00, 19.00, 'Vanilla bean, cream, milk, sugar', 'Milk; possible egg depending on recipe', 'Available'),
    ('PS-002', 'Chocolate Bliss', 'Chocolate', 'Rich chocolate indulgence with a deep cocoa finish.', 230, 12.00, 21.00, 'Cocoa, cream, milk, sugar', 'Milk; possible soy', 'Available'),
    ('PS-003', 'Strawberry Delight', 'Fruit', 'Sweet strawberry flavor with bright berry notes.', 200, 10.00, 20.00, 'Strawberries, cream, milk, sugar', 'Milk', 'Available'),
    ('PS-004', 'Cookies & Cream', 'Mix-in', 'Creamy vanilla folded with chocolate cookie pieces.', 220, 12.00, 21.00, 'Cream, milk, sugar, chocolate cookies', 'Milk, wheat; possible soy', 'Available'),
    ('PS-005', 'Mint Chocolate Chip', 'Chocolate / Mint', 'Cool mint ice cream with crisp chocolate chips.', 210, 11.00, 20.00, 'Cream, milk, sugar, mint flavor, chocolate', 'Milk; possible soy', 'Available'),
    ('PS-006', 'Cookie Dough Dream', 'Mix-in', 'Vanilla ice cream with chocolate chip cookie dough bites.', 230, 13.00, 22.00, 'Cream, milk, sugar, cookie dough, chocolate chips', 'Milk, wheat, soy; possible egg', 'Available'),
    ('PS-007', 'Salted Caramel Swirl', 'Caramel', 'Silky caramel ribbons balanced with sea salt.', 240, 13.00, 24.00, 'Cream, milk, sugar, caramel, sea salt', 'Milk; possible soy', 'Available'),
    ('PS-008', 'Birthday Cake', 'Dessert-inspired', 'Cake-batter-inspired ice cream with colorful sprinkles.', 230, 12.00, 23.00, 'Cream, milk, sugar, cake flavor, sprinkles', 'Milk, wheat; possible soy and egg', 'Seasonal'),
    ('PS-009', 'Rainbow Sherbet', 'Sherbet', 'Refreshing fruit blend with orange, raspberry, and lime notes.', 180, 2.00, 28.00, 'Fruit flavors, sugar, water; dairy may be present', 'Check recipe; may contain milk', 'Available'),
    ('PS-010', 'Black Cherry', 'Fruit', 'Bold cherry flavor with sweet-tart fruit notes.', 190, 9.00, 22.00, 'Cherries, cream, milk, sugar', 'Milk', 'Seasonal'),
    ('PS-011', 'Butter Pecan', 'Nut', 'Buttery ice cream with roasted pecan pieces.', 220, 14.00, 18.00, 'Cream, milk, sugar, pecans, butter', 'Milk, tree nuts (pecan)', 'Available'),
    ('PS-012', 'Moose Tracks', 'Mix-in', 'Vanilla ice cream with fudge ribbons and peanut butter cups.', 250, 14.00, 24.00, 'Cream, milk, sugar, fudge, peanut butter cups', 'Milk, peanuts; possible soy and wheat', 'Available'),
    ('PS-013', 'Coffee Crunch', 'Coffee', 'Coffee ice cream with crunchy chocolate pieces.', 230, 13.00, 21.00, 'Cream, milk, sugar, coffee, chocolate', 'Milk; possible soy', 'Available'),
    ('PS-014', 'Toffee Fudge', 'Chocolate / Toffee', 'Creamy vanilla with buttery toffee and fudge pieces.', 240, 14.00, 23.00, 'Cream, milk, sugar, toffee, fudge', 'Milk; possible wheat, soy, tree nuts', 'Available'),
    ('PS-015', 'Caramel Cookie', 'Caramel / Mix-in', 'Caramel ice cream with crunchy cookie pieces.', 235, 13.00, 23.00, 'Cream, milk, sugar, caramel, cookies', 'Milk, wheat; possible soy', 'Available'),
    ('PS-016', 'Tropical Dream', 'Fruit', 'Mango and pineapple-inspired creamy blend.', 200, 9.00, 23.00, 'Mango, pineapple, cream, milk, sugar', 'Milk', 'Seasonal'),
    ('PS-017', 'Blueberry Cheesecake', 'Dessert-inspired', 'Cheesecake-inspired ice cream with blueberry swirls.', 220, 12.00, 21.00, 'Cream, milk, cream cheese, sugar, blueberries, cookie crumb', 'Milk, wheat; possible soy', 'Available'),
    ('PS-018', 'Pistachio Paradise', 'Nut', 'Roasted pistachio flavor in a creamy, nutty base.', 230, 13.00, 20.00, 'Cream, milk, sugar, pistachios', 'Milk, tree nuts (pistachio)', 'Available'),
    ('PS-019', 'Chocolate Mint', 'Chocolate / Mint', 'Rich chocolate ice cream with a refreshing mint twist.', 225, 12.00, 22.00, 'Cream, milk, sugar, cocoa, mint flavor', 'Milk; possible soy', 'Available'),
    ('PS-020', 'Strawberry Cheesecake', 'Dessert-inspired', 'Strawberry ice cream with cheesecake-style chunks.', 225, 12.00, 22.00, 'Cream, milk, cream cheese, strawberries, sugar, cookie pieces', 'Milk, wheat; possible soy', 'Available')
) AS src (
    flavor_id, flavor_name, category_name, description,
    calories, fat_grams, sugar_grams, ingredients, allergens, availability_status
)
JOIN public.categories AS c ON c.category_name = src.category_name
WHERE TRUE
ON CONFLICT (flavor_id) DO NOTHING;

COMMIT;

SELECT COUNT(*) AS category_count FROM public.categories;
SELECT COUNT(*) AS flavor_count FROM public.flavors;
SELECT flavor_id, flavor_name, calories, fat_grams, sugar_grams,
       price, stock_quantity, availability_status
FROM public.flavors
ORDER BY flavor_id;
