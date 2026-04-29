function Stats({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    total === 0
      ? 0
      : Math.round(
          students.reduce((a, b) => a + b.score, 0) / total
        );

  return (
    <div className="stats">
      <div className="card">
        <p>Total</p>
        <h2>{total}</h2>
      </div>

      <div className="card">
        <p>Passed</p>
        <h2>{passed}</h2>
      </div>

      <div className="card highlight">
        <p>Avg Score</p>
        <h2>{avg}</h2>
      </div>
    </div>
  );
}

export default Stats;