const BASE =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

function authHeaders() {
  const token = localStorage.getItem("token");
  const h = { "Content-Type": "application/json" };
  if (token) h.Authorization = `Token ${token}`;
  return h;
}

export async function login(username, password) {
  const res = await fetch(`${BASE}/api/auth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchTasks({ overdueOnly } = {}) {
  const params = new URLSearchParams();
  if (overdueOnly) params.set("overdue_only", "1");
  const res = await fetch(`${BASE}/api/tasks/?${params}`, { headers: authHeaders() });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function createTask(payload) {
  const res = await fetch(`${BASE}/api/tasks/`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function reorderTasks(orderedIds) {
  const res = await fetch(`${BASE}/api/tasks/reorder/`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ ordered_ids: orderedIds }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
