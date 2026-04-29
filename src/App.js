import { useState } from "react";
import Header from "./component/Header";
import Stats from "./component/Stats";
import AddStudent from "./component/AddStudent";
import Table from "./component/Table";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rohan", score: 78 },
    { id: 2, name: "Rohit", score: 45 },
    { id: 3, name: "Karan", score: 90 },
    { id: 4, name: "Neha", score: 32 },
  ]);

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: Number(newScore) } : s
      )
    );
  };

  const addStudent = (name, score) => {
    setStudents([
      ...students,
      { id: Date.now(), name, score: Number(score) },
    ]);
  };

  return (
    <div className="app">
      <Header />
      <AddStudent addStudent={addStudent} />
      <Stats students={students} />
      <Table students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;