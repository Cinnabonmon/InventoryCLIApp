INSERT INTO suppliers (id, name, email, phone) VALUES
  (1, 'Fresh Farms', 'sales@freshfarms.com', '555-0101'),
  (2, 'River Valley Dairy', 'orders@rivervalleydairy.com', '555-0102'),
  (3, 'Golden Grain Co.', 'contact@goldengrainco.com', '555-0103'),
  (4, 'Sunny Produce Supply', 'hello@sunnyproduce.com', '555-0104');

INSERT INTO inventory (name, category, price, quantity, supplier_id) VALUES
  ('Whole Milk', 'Dairy', 320, 24, 2),
  ('Sourdough Bread', 'Bakery', 450, 18, 1),
  ('Red Apples', 'Produce', 280, 36, 4),
  ('Chicken Breast', 'Meat', 890, 15, 1),
  ('Brown Rice', 'Pantry', 220, 40, 3),
  ('Large Eggs', 'Dairy', 360, 30, 2),
  ('Cheddar Cheese', 'Dairy', 610, 20, 2),
  ('Pasta', 'Pantry', 180, 50, 3);