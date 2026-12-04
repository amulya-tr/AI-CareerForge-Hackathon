function Result() {
  const score = Number(localStorage.getItem("score")) || 0;

  return (
    <div style={styles.container}>
      <h1>AI Interview Report</h1>

      <div style={styles.circle}>
        {score}/100
      </div>

      <div style={styles.card}>
        {score > 75 ? "🚀 Interview Ready" :
         score > 50 ? "👍 Almost Ready" :
         "📉 Needs Improvement"}
      </div>

      <div style={styles.card}>
        <h3>AI Feedback</h3>
        <p>
          {score > 75
            ? "Strong profile. Focus on mock interviews & system design."
            : score > 50
            ? "Improve DSA + communication skills."
            : "Start with fundamentals and practice daily."}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #111827)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },
  circle: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "#22c55e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    margin: "20px"
  },
  card: {
    background: "rgba(255,255,255,0.1)",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center"
  }
};

export default Result;