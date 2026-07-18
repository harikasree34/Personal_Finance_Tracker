CREATE DATABASE finance_tracker;
SHOW DATABASES;
USE finance_tracker;

SHOW TABLES;
SELECT * FROM users;

SELECT * FROM transactions;

SELECT * FROM budgets;
DESCRIBE budgets;
DROP TABLE budgets;
CREATE TABLE budgets (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    month VARCHAR(255),
    amount DOUBLE
);



