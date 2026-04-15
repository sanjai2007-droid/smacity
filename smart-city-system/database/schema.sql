-- Table creation for Smart City Database

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user'
);

CREATE TABLE traffic (
    id SERIAL PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    traffic_level VARCHAR(50) NOT NULL,
    accidents INT DEFAULT 0,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE water (
    id SERIAL PRIMARY KEY,
    zone VARCHAR(100) NOT NULL,
    supply_status VARCHAR(50) NOT NULL,
    purity_level DECIMAL(5,2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE electricity (
    id SERIAL PRIMARY KEY,
    grid VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL,
    consumption_mw DECIMAL(10,2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE waste (
    id SERIAL PRIMARY KEY,
    region VARCHAR(100) NOT NULL,
    fill_level_percentage INT NOT NULL,
    last_collected TIMESTAMP
);
