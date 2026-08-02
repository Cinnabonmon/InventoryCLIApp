-- DROP DATABASE IF EXISTS store_db;
-- CREATE DATABASE store_db;

-- Create a new table 'suppliers' with a primary key and columns
CREATE TABLE suppliers (
    id SERIAL PRIMARY KEY NOT NULL,
    name VARCHAR(255),
    email VARCHAR(100),
    phone VARCHAR(20)    
);

-- Create a new table 'inventory' with a primary key and columns
CREATE TABLE inventory (
    id SERIAL PRIMARY KEY NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    supplier_id INTEGER NOT NULL,
    CONSTRAINT fk_supplier
    FOREIGN KEY (supplier_id)
    REFERENCES suppliers(id)
    ON DELETE SET NULL
);


