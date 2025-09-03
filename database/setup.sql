-- Facebook Login Database Setup Script
-- Run this in pgAdmin Query Tool after connecting to PostgreSQL server

-- 1. Create the database
CREATE DATABASE facebook_login_db
    WITH 
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'English_United States.1252'
    LC_CTYPE = 'English_United States.1252'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1;

-- 2. Verify the database was created
SELECT
    datname as "Database Name",
    datowner as "Owner ID", 
    encoding as "Encoding"
FROM pg_database 
WHERE datname = 'facebook_login_db';

-- 3. Show success message
SELECT 'Database facebook_login_db created successfully!' AS status;
