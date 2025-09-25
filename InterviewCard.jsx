import { Link } from "react-router-dom";

export default function InterviewCard({ interview }) {
  return (
    <Link
      to={`/interviews/${interview.id}`}
      className="block rounded-2xl p-4 shadow hover:shadow-md transition"
      data-testid={`card-${interview.id}`}
    >
      <h3 className="text-lg font-semibold">{interview.title}</h3>
      <p className="text-sm opacity-80">Role: {interview.job_role}</p>
      <p className="text-sm opacity-80">Status: {interview.status}</p>
    </Link>
  );
}
