import { useEffect, useState } from "react";

const empty = { name: "", email: "", department: "", salary: "" };

export default function EmployeeForm({ editing, onSubmit, onCancel, errors }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(editing ? { ...editing } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, salary: Number(form.salary) });
  };

  const field = (name, label, type = "text") => (
    <div className="field">
      <label>{label}</label>
      <input name={name} type={type} value={form[name]} onChange={change} />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </div>
  );

  return (
    <form className="card" onSubmit={submit}>
      <h2>{editing ? "Edit Employee" : "Add Employee"}</h2>
      {field("name", "Name")}
      {field("email", "Email", "email")}
      {field("department", "Department")}
      {field("salary", "Salary", "number")}
      <div className="actions">
        <button type="submit" className="primary">{editing ? "Update" : "Add"}</button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
