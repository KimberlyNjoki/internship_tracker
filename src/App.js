import { useState, useEffect } from "react";
import Splash from "./Splash";
import Dashboard from "./Dashboard";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [internships, setInternships] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("internships");
    if (saved) setInternships(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("internships", JSON.stringify(internships));
  }, [internships]);

  const addInternship = (newInternship) => {
    setInternships(prev => [...prev, newInternship]);
  };

  const deleteInternship = (id) => {
    setInternships(prev => prev.filter(item => item.id !== id));
  };

  const editInternship = (id, updated) => {
    setInternships(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  if (showSplash) return <Splash onFinish={() => setShowSplash(false)} />;

  return (
    <Dashboard
      internships={internships}
      addInternship={addInternship}
      deleteInternship={deleteInternship}
      editInternship={editInternship}
    />
  );
}

export default App;
