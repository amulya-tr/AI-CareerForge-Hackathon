import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>ReadyRank AI</h1>

      <p style={styles.subtitle}>
        Interview Readiness Intelligence System
      </p>

      <div style={styles.card}>
        <p>📊 Score Analysis</p>
        <p>📄 Resume Evaluation</p>
        <p>🧠 Skill Assessment</p>
        <p>🚀 Get Hired Faster</p>
      </div>

      <button style={styles.button} onClick={() => navigate("/upload")}>
        Start Assessment
      </button>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "sans-serif"
  },
  title: {
    fontSize: "48px",
    fontWeight: "bold"
  },
  subtitle: {
    marginBottom: "20px",
    opacity: 0.8
  },
  card: {
    background: "rgba(255,255,255,0.1)",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px"
  },
  button: {
    padding: "12px 24px",
    background: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  }
};

export default Landing;