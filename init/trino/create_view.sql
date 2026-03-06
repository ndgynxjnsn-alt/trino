-- Federated view joining PostgreSQL, Oracle, and OpenSearch via Trino.
-- Uses the memory catalog which supports CREATE VIEW.

CREATE SCHEMA IF NOT EXISTS memory.default;

CREATE OR REPLACE VIEW memory.default.employee_overview AS
SELECT
    e.employee_id,
    e.name           AS employee_name,
    e.hire_date,
    d.department_name,
    d.location       AS department_location,
    p.project_name,
    p.budget         AS project_budget,
    p.status         AS project_status
FROM
    postgresql.public.employees        AS e
JOIN
    oracle.trino.departments           AS d
    ON d.department_id = e.department_id
LEFT JOIN
    opensearch.default.projects        AS p
    ON p.employee_id = e.employee_id;
