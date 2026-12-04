import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResumeUpload() {
  const [file, setFile] = useState("");
  const navigate = useNavigate();

  return (
    <div style={styles.center}>
      <h2>AI CareerForge</h2>

      <label style={styles.box}>
        <input
          type="file"
          hidden
          onChange={(e) => setFile(e.target.files[0]?.name)}
        />
        {file || "Click to upload resume"}
      </label>

      <button style={styles.button} onClick={() => navigate("/quiz")}>
        Begin Interview Check
      </button>
    </div>
  );
}

const styles = {
  center: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    padding: "40px",
    border: "2px dashed black",
    marginTop: "20px",
    cursor: "pointer",
  },

  button: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "#0f172a",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },
};