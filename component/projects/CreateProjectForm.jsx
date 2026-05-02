import React from "react";

function CreateProjectForm({
  user,
  form,
  creating,
  error,
  onChange,
  onSubmit,
}) {
  if (!user || user.role !== "admin") return null;

  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <div className="section-title">Create project</div>
      <form
        onSubmit={onSubmit}
        style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Project name"
          value={form.name}
          onChange={onChange}
          style={{
            flex: "1 1 160px",
            borderRadius: 999,
            border: "1px solid #1f2937",
            background: "#020617",
            color: "#f9fafb",
            padding: "7px 10px",
          }}
        />
        <input
          type="text"
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={onChange}
          style={{
            flex: "2 1 220px",
            borderRadius: 999,
            border: "1px solid #1f2937",
            background: "#020617",
            color: "#f9fafb",
            padding: "7px 10px",
          }}
        />
        <button
          type="submit"
          disabled={creating}
          style={{
            borderRadius: 999,
            border: "none",
            padding: "8px 14px",
            background: "linear-gradient(135deg,#22c55e,#22c55e)",
            color: "#020617",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {creating ? "Creating..." : "Add"}
        </button>
      </form>
      {error && (
        <p style={{ color: "#fca5a5", marginTop: 6, fontSize: 12 }}>{error}</p>
      )}
    </div>
  );
}

export default CreateProjectForm;