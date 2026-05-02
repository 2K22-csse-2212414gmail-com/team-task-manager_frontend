import React from "react";
import { Link } from "react-router-dom";

function ProjectList({ projects, loading }) {
  return (
    <section className="section">
      <div className="section-title">Your projects</div>
      {loading ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>Loading...</p>
      ) : projects.length === 0 ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>
          No projects yet. Ask an admin to create one.
        </p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Members</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.description || "-"}</td>
                  <td>{p.members?.length || 0}</td>
                  <td>
                    <Link
                      style={{
                        fontSize: 12,
                        color: "#a5b4fc",
                        textDecoration: "none",
                      }}
                      to={`/projects/${p._id}`}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ProjectList;