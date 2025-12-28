import { useEffect, useState } from "react";

export default function App() {
  const [msg, setMsg] = useState("...");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/hello")
      .then((r) => r.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg("req error"));
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>react + flask</h1>
      <p>{msg}</p>
    </div>
  );
}
