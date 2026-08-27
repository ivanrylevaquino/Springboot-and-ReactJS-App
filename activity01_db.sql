-- ============================================================================
-- activity01_db — schema + seed data for the Authenticated Service Request lab
-- ============================================================================
-- Mirrors exactly what Hibernate would auto-generate from AppUser and
-- ServiceRequest (spring.jpa.hibernate.ddl-auto=update), so you can:
--   1) Run this once for a ready-to-test DB (schema + two demo accounts), OR
--   2) Skip it entirely and just let the Spring Boot app create the tables
--      itself on first run — either way the resulting schema matches.
--
-- Usage:
--   mysql -u <your_user> -p < activity01_db.sql
-- ============================================================================

CREATE DATABASE IF NOT EXISTS activity01_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE activity01_db;

-- ----------------------------------------------------------------------------
-- app_users  ->  edu.cit.aquino.activity01.model.AppUser
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS service_requests;
DROP TABLE IF EXISTS app_users;

CREATE TABLE app_users (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    CONSTRAINT uk_app_users_username UNIQUE (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------------------------
-- service_requests  ->  edu.cit.aquino.activity01.model.ServiceRequest
-- ----------------------------------------------------------------------------
CREATE TABLE service_requests (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    title         VARCHAR(255)  NOT NULL,
    description   VARCHAR(2000),
    category      VARCHAR(255)  NOT NULL,
    date_created  DATETIME(6)   NOT NULL,
    owner_id      BIGINT        NOT NULL,
    CONSTRAINT fk_service_requests_owner
        FOREIGN KEY (owner_id) REFERENCES app_users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_service_requests_owner_id ON service_requests(owner_id);

-- ----------------------------------------------------------------------------
-- Seed data — two demo accounts for the lab's "User A / User B" ownership test
-- ----------------------------------------------------------------------------
-- Passwords below are real BCrypt hashes (same algorithm Spring Security's
-- BCryptPasswordEncoder uses), so you can log in with these immediately:
--
--   username: userA   password: Password123!
--   username: userB   password: Password456!
--
-- Change or remove these before actually submitting/using this for real.
INSERT INTO app_users (username, password) VALUES
    ('userA', '$2b$10$ebHehXN5QJpFoSVS3HMgl.RM8..epvGS3R6bTumIpGrdMa5ExL66C'),
    ('userB', '$2b$10$yE/n1Il.kpvKQxRbWLq.IOSBVmpvjvMZKaZUTdl5dQPCR4UJ1TFO2');

-- One sample request owned by userA, so you can immediately test that userB
-- gets a 404 when trying to view/edit/delete it (GET/PUT/DELETE /api/requests/1
-- while authenticated as userB).
INSERT INTO service_requests (title, description, category, date_created, owner_id)
VALUES (
    'Fix leaking faucet',
    'Kitchen faucet has been dripping for a week.',
    'Maintenance',
    NOW(),
    (SELECT id FROM app_users WHERE username = 'userA')
);
