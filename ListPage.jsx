import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import InterviewCard from "../components/InterviewCard.jsx";
import { apiGet, API_USERNAME } from "../api.js";

export default function ListPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setStatus("loading");
        const data = await apiGet(`/interview?username=eq.${API_USERNAME}&order=id.desc`);
        setItems(data);
        setStatus("done");
      } catch (e) {
        setError(e.message);
        setStatus("error");
      }
    })();
  }, []);

  return (
    <div className="grid gap-4">
      <header className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Interviews</h2>
        <Link to="/new" className="rounded-xl px-4 py-2 bg-black text-white">New</Link>
      </header>

      {status === "loading" && <p>Loading…</p>}
      {status === "error" && <p className="text-red-600">{error}</p>}
      {status === "done" && items.length === 0 && (
        <p className="opacity-70">No interviews yet. Click “New” to add one.</p>
        )}

      <div className="grid gap-3" data-testid="list">
        {items.map((it) => (
          <InterviewCard key={it.id} interview={it} />
        ))}
      </div>
    </div>
  );
}
