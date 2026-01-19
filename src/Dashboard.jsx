import React, { useState } from "react";
import InternshipForm from "./components/InternshipForm";
import InternshipList from "./components/InternshipList";

function Dashboard({ internships, addInternship, deleteInternship, editInternship }) {
  const [filter, setFilter] = useState("All");

  const filtered = internships.filter(item => filter === "All" ? true : item.status === filter);

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Internship Tracker</h1>

      <div style={styles.filter}>
        <label style={{ color: "#f0f9ff" }}>Filter by status:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </div>

      <InternshipForm onAdd={addInternship} />
      <InternshipList
        data={filtered}
        onDelete={deleteInternship}
        onEdit={editInternship}
      />
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #0f172a, #1e3a8a, #3b82f6)",
    padding: "40px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    fontSize: "2.8rem",
    color: "#f0f9ff",
    marginBottom: "20px",
    textAlign: "center",
    fontWeight: "700",
  },
  filter: {
    marginBottom: "25px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  select: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
  },
};

export default Dashboard;
