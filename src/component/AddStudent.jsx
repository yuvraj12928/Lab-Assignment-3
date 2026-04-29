import { useState } from "react";

function AddStudent({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !score) return;

    addStudent(name, score);
    setName("");
    setScore("");
  };

  return (
    <form className="add-bar" onSubmit={handleSubmit}>
      <input
        placeholder="Student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Score (0-100)"
        type="number"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <button type="submit">+ ADD</button>
    </form>
  );
}

export default AddStudent;