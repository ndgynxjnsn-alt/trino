ALTER SESSION SET CURRENT_SCHEMA = trino;

CREATE TABLE departments (
    department_id   NUMBER(10) PRIMARY KEY,
    department_name VARCHAR2(100) NOT NULL,
    location        VARCHAR2(100) NOT NULL
);

INSERT INTO departments VALUES (10, 'Engineering',  'Berlin');
INSERT INTO departments VALUES (20, 'Marketing',    'London');
INSERT INTO departments VALUES (30, 'Finance',      'New York');

COMMIT;
