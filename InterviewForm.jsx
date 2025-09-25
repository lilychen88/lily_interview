import { useState } from "react";

export default function InterviewForm({ onSubmit, pending }) {
  const [title, setTitle] = useState("");
  const [job_role, setJobRole] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Published");
  const canSave = title.trim() && job_role.trim();

  return (
    <form
      className="grid gap-3 max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ title, job_role, description, status });
      }}
      data-testid="form"
    >
      <label className="grid gap-1">
        <span className="text-sm">Title</span>
        <input
          className="border rounded p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          data-testid="field-title"
        />
      </label>

      <label className="grid gap-1">
        <span className="text-sm">Job Role</span>
        <input
          className="border rounded p-2"
          value={job_role}
          onChange={(e) => setJobRole(e.target.value)}
          required
          data-testid="field-job_role"
        />
      </label>

      <label className="grid gap-1">
        <span className="text-sm">Description</span>
        <textarea
          className="border rounded p-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          data-testid="field-description"
        />
      </label>

      <label className="grid gap-1">
        <span className="text-sm">Status</span>
        <select
          className="border rounded p-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          data-testid="field-status"
        >
          <option>Published</option>
          <option>Draft</option>
          <option>Archived</option>
        </select>
      </label>

      <button
        disabled={pending || !canSave}
        className="rounded-xl px-4 py-2 bg-black text-white"
        data-testid="btn-submit"
      >
        {pending ? "Saving…" : "Create Interview"}
      </button>
    </form>
  );
}
