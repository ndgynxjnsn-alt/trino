CREATE TABLE employees (
    employee_id   INTEGER PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    department_id INTEGER NOT NULL,
    hire_date     DATE NOT NULL
);

INSERT INTO employees (employee_id, name, department_id, hire_date) VALUES
    (1, 'Alice Johnson',   10, '2020-03-15'),
    (2, 'Bob Smith',       20, '2019-07-01'),
    (3, 'Carol Williams',  10, '2021-01-10'),
    (4, 'David Brown',     30, '2018-11-20'),
    (5, 'Eve Davis',       20, '2022-06-05');
