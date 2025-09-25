import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InterviewForm from "../components/InterviewForm.jsx";
import { apiPost, API_USERNAME } from "../api.js";

export default function NewPage() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const nav = useNavigate();

  async function handleCreate(payload) {
    try {
      setPending(true);
      setError(null);
      const body = { ...payload, username: API_USERNAME };
      const created = await apiPost("/interview", body);

      // If API returned the new row, go to detail; else go home
      if (created && Array.isArray(created) && created[0]?.id) {
        nav(`/interviews/${created[0].id}`);
      } else if (created && created?.id) {
        nav(`/interviews/${created.id}`);
      } else {
        nav("/");
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-4">
      <h2 className="text-2xl font-bold">New Interview</h2>
      {error && <p className="text-red-600">{error}</p>}
      <InterviewForm onSubmit={handleCreate} pending={pending} />
    </div>
  );
}
