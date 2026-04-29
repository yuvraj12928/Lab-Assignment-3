import { useState } from "react";

function Row({ student, updateScore }) {
  const [temp, setTemp] = useState(student.score);

  const status = student.score >= 40 ? "PASS" : "FAIL";

  return (
    <div className="row">
      <span>{student.name}</span>

      <span className="score">{student.score}</span>

      <span className={status === "PASS" ? "pass" : "fail"}>
        ● {status}
      </span>

      <span>
        <input
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
        />
        <button onClick={() => updateScore(student.id, temp)}>
          SAVE
        </button>
      </span>
    </div>
  );
}

export default Row;