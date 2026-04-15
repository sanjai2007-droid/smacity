-- Mock initialization data for smart city db

INSERT INTO users (username, password_hash, role) VALUES 
('admin', 'mock_hash_for_admin', 'admin');

INSERT INTO traffic (location, traffic_level, accidents) VALUES
('Main Street', 'High', 2),
('Broadway', 'Medium', 0);

INSERT INTO water (zone, supply_status, purity_level) VALUES
('North Zone', 'Active', 95.00),
('South Zone', 'Maintenance', 80.50);

INSERT INTO electricity (grid, status, consumption_mw) VALUES
('Downtown', 'Optimal', 450.00),
('Suburbs', 'Overload', 600.50);

INSERT INTO waste (region, fill_level_percentage, last_collected) VALUES
('Sector A', 85, '2026-04-14 10:00:00'),
('Sector B', 40, '2026-04-15 07:00:00');
