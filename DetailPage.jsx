import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiGet } from "../api.js";

export default function DetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setStatus("loading");
        const data = await apiGet(`/interview?id=eq.${id}`);
        setItem(Array.isArray(data) ? data[0] : data);
        setStatus("done");
      } catch (e) {
        setError(e.message);
        setStatus("error");
      }
    })();
  }, [id]);

  if (status === "loading") return <p>Loading…</p>;
  if (status === "error") return <p className="text-red-600">{error}</p>;
  if (!item) return <p>Not found.</p>;

  return (
    <article className="grid gap-2" data-testid="detail">
      <h2 className="text-2xl font-bold">{item.title}</h2>
      <p><b>Role:</b> {item.job_role}</p>
      <p><b>Status:</b> {item.status}</p>
      {item.description && (
        <div>
          <b>Description</b>
          <p>{item.description}</p>
        </div>
      )}
      <Link to="/" className="underline">Back</Link>
    </article>
  );
}
