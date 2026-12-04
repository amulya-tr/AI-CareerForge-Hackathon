import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const navigate = useNavigate();

  const questions = [
    {
      q: "What is React?",
      options: ["Library", "Framework", "Language", "Database"],
      answer: 0,
      area: "Technical Skills",
    },
    {
      q: "What is useState?",
      options: ["Hook", "API", "Server", "Database"],
      answer: 0,
      area: "Technical Skills",
    },
    {
      q: "Good resume should be?",
      options: ["Long", "Clear", "Messy", "Random"],
      answer: 1,
      area: "Resume Strength",
    },
    {
      q: "Best communication style?",
      options: ["Structured", "Confusing", "Silent", "Memorized only"],
      answer: 0,
      area: "Communication",
    },
    {
      q: "Where to upload projects?",
      options: ["GitHub", "Notepad", "Excel", "Word"],
      answer: 0,
      area: "Portfolio",
    },
  ];

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState({});

  const handleAnswer = (i) => {
    const q = questions[index];

    if (i === q.answer) {
      setScore(score + 1);
    } else {
      setWrong((prev) => ({
        ...prev,
        [q.area]: (prev[q.area] || 0) + 1,
      }));
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      navigate("/result", {
        state: {
          score,
          total: questions.length,
          wrong,
        },
      });
    }
  };

  return (
    <div style={styles.center}>
      <div style={styles.card}>
        <h2>Question {index + 1}/5</h2>
        <p>{questions[index].q}</p>

        {questions[index].options.map((opt, i) => (
          <button key={i} style={styles.option} onClick={() => handleAnswer(i)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "400px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  option: {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "10px",
  },
};