import { useState } from "react";
import { trpc } from "./trpc";
import "./App.css";

function EmployeeTable() {
  const { data, isLoading, error } = trpc.employeeOverview.useQuery();

  if (isLoading) return <p>Loading employee data from Trino...</p>;
  if (error) return <p className="error">Error: {error.message}</p>;
  if (!data?.length) return <p>No data found.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Hire Date</th>
          <th>Department</th>
          <th>Location</th>
          <th>Project</th>
          <th>Budget</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.employee_id}>
            <td>{row.employee_id}</td>
            <td>{row.employee_name}</td>
            <td>{row.hire_date}</td>
            <td>{row.department_name}</td>
            <td>{row.department_location}</td>
            <td>{row.project_name ?? "-"}</td>
            <td>
              {row.project_budget != null
                ? `$${row.project_budget.toLocaleString()}`
                : "-"}
            </td>
            <td>{row.project_status ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function QueryRunner() {
  const [sql, setSql] = useState("");
  const mutation = trpc.query.useMutation();

  return (
    <div className="query-runner">
      <h2>Ad-hoc Query</h2>
      <textarea
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        placeholder="SELECT * FROM memory.default.employee_overview"
        rows={3}
      />
      <button onClick={() => mutation.mutate({ sql })} disabled={!sql.trim()}>
        Run Query
      </button>
      {mutation.isPending && <p>Running...</p>}
      {mutation.error && <p className="error">Error: {mutation.error.message}</p>}
      {mutation.data && (
        <pre className="results">
          {JSON.stringify(mutation.data.rows, null, 2)}
        </pre>
      )}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Trino Dashboard</h1>
      <section>
        <h2>Employee Overview</h2>
        <p className="subtitle">
          Federated view across PostgreSQL, Oracle &amp; OpenSearch
        </p>
        <EmployeeTable />
      </section>
      <QueryRunner />
    </div>
  );
}

export default App;
