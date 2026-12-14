const BASE = "http://localhost:8080/api/employees";

async function handle(res) {
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data;
  return data;
}

export const getEmployees = (search = "") =>
  fetch(`${BASE}${search ? `?search=${encodeURIComponent(search)}` : ""}`).then(handle);

export const createEmployee = (emp) =>
  fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(emp),
  }).then(handle);

export const updateEmployee = (id, emp) =>
  fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(emp),
  }).then(handle);

export const deleteEmployee = (id) =>
  fetch(`${BASE}/${id}`, { method: "DELETE" }).then(handle);
