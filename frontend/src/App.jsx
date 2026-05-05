import { useCallback, useEffect, useMemo, useState } from "react";
import * as api from "./api/client";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [overdueOnly, setOverdueOnly] = useState(false);

  //2const overdueOnlyMemo = useMemo(() => overdueOnly, [overdueOnly]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchTasks({ overdueOnly });
      //3const data = await api.fetchTasks({ overdueOnly: overdueOnlyMemo });
      setTasks(data.results || data); //1setTasks(data);   
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setLoading(false);
    }
  //}, []);
  }, [overdueOnly]);

  useEffect(() => {
    if (!token) return;
    load();
  }, [token, load]);

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    try {
      const body = await api.login(username, password);
      localStorage.setItem("token", body.token);
      setToken(body.token);
    } catch (err) {
      setError(String(err.message || err));
    }
  }

  async function handleCreateSample() {
    setError(null);
    try {
      await api.createTask({
        title: `Sample ${new Date().toISOString()}`,
        status: "open",
        labels: [],
      });
      await load();
    } catch (err) {
      setError(String(err.message || err));
    }
  }

  async function handleShuffleOrder() {
    if (!tasks.length) return;
    try {
      const ids = tasks.map((t) => t.id).sort(() => Math.random() - 0.5);
      const reordered = await api.reorderTasks(ids);
      //setTasks(reordered); 
      setTasks(reordered.results || reordered);
    } catch (err) {
      setError(String(err.message || err));
    }
  }

  if (!token) {
    return (
      <div style={{ fontFamily: "system-ui", maxWidth: 420, margin: "48px auto" }}>
        <h1>Mission Board</h1>
        <p style={{ color: "#555" }}>Sign in (create a Django user + token first).</p>
        {error ? <pre style={{ color: "crimson" }}>{error}</pre> : null}
        <form onSubmit={handleLogin}>
          <div>
            <label>
              Username
              <input value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: "100%" }} />
            </label>
          </div>
          <div style={{ marginTop: 8 }}>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%" }}
              />
            </label>
          </div>
          <button type="submit" style={{ marginTop: 12 }}>
            Store token
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 720, margin: "32px auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Tasks</h1>
        <button
          type="button"
          onClick={() => {
            localStorage.removeItem("token");
            setToken(null);
          }}
        >
          Sign out
        </button>
      </header>

      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginTop: 16 }}>
        <label>
          <input
            type="checkbox"
            checked={overdueOnly}
            onChange={(e) => setOverdueOnly(e.target.checked)}
          />{" "}
          Overdue only
        </label>
        <button type="button" onClick={() => load()} disabled={loading}>
          Refresh
        </button>
        <button type="button" onClick={handleCreateSample} disabled={loading}>
          Create sample task
        </button>
        <button type="button" onClick={handleShuffleOrder} disabled={loading || !tasks.length}>
          Shuffle order (stress)
        </button>
      </div>

      {error ? <pre style={{ color: "crimson", marginTop: 12 }}>{error}</pre> : null}
      {loading ? <p style={{ marginTop: 12 }}>Loading…</p> : null}

      <ul style={{ marginTop: 16, lineHeight: 1.6 }}>
        {tasks.length === 0 && !loading ? <li>No rows (or failed to parse response shape).</li> : null}
        {tasks.map?.((t) => (
          <li key={t.id}>
            <strong>{t.title}</strong> — {t.status} (#{t.sort_rank})
            {t.due_at ? <span style={{ color: "#666" }}> · due {t.due_at}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
