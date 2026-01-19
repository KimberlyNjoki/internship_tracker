import React, { useEffect } from "react";

function Splash({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div style={styles.container}>
      <img src="/logo.png" alt="InternTrack Logo" style={styles.logo} />
      <h1 style={styles.text}>InternTrack</h1>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e3a8a, #3b82f6)",
    color: "white",
  },
  logo: {
    width: "120px",
    height: "120px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "2.5rem",
    letterSpacing: "3px",
    fontWeight: "700",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
};

export default Splash;
