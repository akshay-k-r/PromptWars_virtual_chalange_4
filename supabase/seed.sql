-- Seed data for PitchAI (MetLife Stadium and AT&T Stadium)

-- 1. Insert Stadiums
-- MetLife Stadium (East Rutherford, NJ) - Coordinates: 40.8135, -74.0743
-- AT&T Stadium (Arlington, TX) - Coordinates: 32.7473, -97.0945
INSERT INTO stadiums (id, name, city, capacity, latitude, longitude) VALUES
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'MetLife Stadium', 'East Rutherford, NJ', 82500, 40.8135, -74.0743),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'AT&T Stadium', 'Arlington, TX', 80000, 32.7473, -97.0945)
ON CONFLICT (name) DO UPDATE SET city = EXCLUDED.city, capacity = EXCLUDED.capacity, latitude = EXCLUDED.latitude, longitude = EXCLUDED.longitude;

-- 2. Insert Zones for MetLife Stadium (a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a)
-- We insert Gates, Sections, Concourse zones, and Facilities around MetLife Stadium center.
-- For coordinates, we offset slightly from the stadium center: 40.8135, -74.0743
INSERT INTO stadium_zones (stadium_id, name, type, latitude, longitude, crowd_density, status) VALUES
-- Gates
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'MetLife Gate (Gate A)', 'gate', 40.8145, -74.0750, 0.65, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Verizon Gate (Gate B)', 'gate', 40.8140, -74.0730, 0.85, 'busy'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'HAPAG-Lloyd Gate (Gate C)', 'gate', 40.8125, -74.0732, 0.40, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Welcoming Gate (Gate D)', 'gate', 40.8128, -74.0755, 0.25, 'open'),

-- Sections
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Section 101 (Lower Pitch)', 'section', 40.8139, -74.0745, 0.70, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Section 112 (Midfield Fan Zone)', 'section', 40.8135, -74.0738, 0.90, 'busy'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Section 201 (Mid Level North)', 'section', 40.8141, -74.0742, 0.50, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Section 224 (Mid Level South)', 'section', 40.8129, -74.0744, 0.45, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Section 301 (Upper Level East)', 'section', 40.8133, -74.0752, 0.30, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Section 330 (Upper Level West)', 'section', 40.8137, -74.0734, 0.60, 'open'),

-- Facilities
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'North Concourse Restrooms', 'facility', 40.8143, -74.0746, 0.80, 'busy'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'South Concourse Food Court', 'facility', 40.8127, -74.0740, 0.75, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'First Aid Center - Gate A', 'facility', 40.8144, -74.0749, 0.15, 'open'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Official FIFA Fan Shop', 'facility', 40.8135, -74.0749, 0.95, 'busy'),
('a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a', 'Wheelchair Rental Hub', 'facility', 40.8130, -74.0754, 0.20, 'open')
ON CONFLICT (stadium_id, name) DO NOTHING;


-- 3. Insert Zones for AT&T Stadium (b426fa17-4ef8-4903-b09e-711bc23927d1)
-- Center coordinates: 32.7473, -97.0945
INSERT INTO stadium_zones (stadium_id, name, type, latitude, longitude, crowd_density, status) VALUES
-- Gates
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Entry Gate A (North)', 'gate', 32.7483, -97.0949, 0.75, 'busy'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Entry Gate K (East)', 'gate', 32.7475, -97.0931, 0.50, 'open'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Entry Gate H (South)', 'gate', 32.7461, -97.0941, 0.88, 'busy'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Entry Gate D (West)', 'gate', 32.7471, -97.0959, 0.35, 'open'),

-- Sections
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Section 105 (Lower East Side)', 'section', 32.7474, -97.0936, 0.85, 'busy'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Section 125 (Lower West Side)', 'section', 32.7472, -97.0954, 0.60, 'open'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Section 210 (Mid Level Club)', 'section', 32.7478, -97.0942, 0.40, 'open'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Section 235 (Mid Level Corner)', 'section', 32.7468, -97.0948, 0.45, 'open'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Section 411 (Upper Deck North)', 'section', 32.7481, -97.0945, 0.92, 'busy'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Section 440 (Upper Deck South)', 'section', 32.7465, -97.0945, 0.55, 'open'),

-- Facilities
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'East Concourse Medical Plaza', 'facility', 32.7475, -97.0935, 0.10, 'open'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Miller Lite Plaza (Concessions)', 'facility', 32.7482, -97.0952, 0.80, 'busy'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'Main Fan Pro Shop', 'facility', 32.7470, -97.0940, 0.90, 'busy'),
('b426fa17-4ef8-4903-b09e-711bc23927d1', 'ADA Accessibility Center', 'facility', 32.7473, -97.0956, 0.20, 'open')
ON CONFLICT (stadium_id, name) DO NOTHING;
