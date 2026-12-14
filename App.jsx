import { useEffect, useState } from "react";
import EmployeeForm from "./EmployeeForm.jsx";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "./api.js";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState("");

  const load = async (q = search) => {
    try {
      setEmployees(await getEmployees(q));
      setLoadError("");
    } catch {
      setLoadError("Cannot reach the backend. Is it running on port 8080?");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (emp) => {
    try {
      if (editing) await updateEmployee(editing.id, emp);
      else await createEmployee(emp);
      setEditing(null);
      setErrors({});
      load();
    } catch (err) {
      setErrors(err || {});
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    await deleteEmployee(id);
    load();
  };

  return (
    <div className="container">
      <h1>Employee Management</h1>
      {loadError && <p className="error banner">{loadError}</p>}

      <EmployeeForm
        editing={editing}
        errors={errors}
        onSubmit={save}
        onCancel={() => { setEditing(null); setErrors({}); }}
      />

      <div className="card">
        <div className="toolbar">
          <h2>Employees ({employees.length})</h2>
          <input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); load(e.target.value); }}
          />
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Salary</th><th></th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 && (
              <tr><td colSpan="6" className="empty">No employees found</td></tr>
            )}
            {employees.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.department}</td>
                <td>{e.salary.toLocaleString()}</td>
                <td className="row-actions">
                  <button onClick={() => { setEditing(e); setErrors({}); }}>Edit</button>
                  <button className="danger" onClick={() => remove(e.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
