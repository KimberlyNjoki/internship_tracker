import { useState, useEffect } from "react";

function InternshipForm({ onAdd, editItem }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  useEffect(() => {
    if (editItem) {
      setCompany(editItem.company);
      setRole(editItem.role);
      setStatus(editItem.status);
    }
  }, [editItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company || !role) return;

    if (editItem) {
      editItem.onEdit({
        id: editItem.id,
        company,
        role,
        status,
      });
    } else {
      onAdd({
        id: Date.now(),
        company,
        role,
        status,
      });
    }

    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        style={styles.input}
        type="text"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <input
        style={styles.input}
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <select style={styles.select} value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <button style={styles.button}>{editItem ? "Update" : "Add"}</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "12px",
    marginBottom: "30px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    minWidth: "180px",
  },
  select: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
  },
  button: {
    padding: "12px 25px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg, #3b82f6, #1e40af)",
    color: "white",
    cursor: "pointer",
    fontWeight: "700",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  },
};

export default InternshipForm;
