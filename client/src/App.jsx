import { useEffect, useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function loadItems() {
    setErr("");
    setLoading(true);
    try {
      const res = await fetch("/api/items");
      if (!res.ok) throw new Error("failed to load");
      const data = await res.json();
      setItems(data);
    } catch {
      setErr("could not load items");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function addItem(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setErr("");
    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      if (!res.ok) {
        const maybe = await res.json().catch(() => ({}));
        throw new Error(maybe?.error || "failed to add");
      }
      const created = await res.json();
      setItems((prev) => [created, ...prev]);
      setText("");
    } catch (e2) {
      setErr(e2?.message || "could not add");
    }
  }

  async function deleteItem(id) {
    setErr("");
    try {
      const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("failed to delete");
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch {
        setErr("could not delete");
      }
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 520 }}>
      <h1>items</h1>

      <form onSubmit={addItem} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="new item..."
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit" style={{ padding: "10px 14px" }}>
          add
        </button>
      </form>

      {err ? <div style={{ marginBottom: 12 }}>{err}</div> : null}

      {loading ? (
        <div>loading...</div>
      ) : items.length === 0 ? (
        <div>empty</div>
      ) : (
        <ul style={{ paddingLeft: 18 }}>
          {items.map((it) => (
            <li key={it.id} style={{ marginBottom: 8, display: "flex", gap: 10 }}>
              <span style={{ flex: 1 }}>{it.text}</span>
              <button onClick={() => deleteItem(it.id)}>delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
