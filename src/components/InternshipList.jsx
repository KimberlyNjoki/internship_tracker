const statusColors = {
  Applied: "#3b82f6",
  Interview: "#facc15",
  Offer: "#10b981",
  Rejected: "#ef4444",
};

function InternshipList({ data = [], onDelete, onEdit }) {
  return (
    <div>
      {data.length === 0 ? (
        <p style={{ textAlign: "center", color: "#f0f9ff" }}>No internships added yet.</p>
      ) : (
        data.map(item => (
          <div
            key={item.id}
            style={{
              ...styles.card,
              borderLeft: `6px solid ${statusColors[item.status]}`,
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <div>
              <h3 style={{ margin: 0, color: "#f0f9ff" }}>{item.company}</h3>
              <p style={{ margin: 0, color: "#e0e7ff" }}>{item.role}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ color: statusColors[item.status], fontWeight: "700" }}>
                {item.status}
              </span>
              <button style={styles.delete} onClick={() => onDelete(item.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(255,255,255,0.1)",
    padding: "15px 20px",
    borderRadius: "12px",
    marginBottom: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  delete: {
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "6px 14px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default InternshipList;
