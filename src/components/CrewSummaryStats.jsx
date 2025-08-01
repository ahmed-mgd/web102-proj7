const CrewSummaryStats = ({ crewmates }) => {
  if (!crewmates.length) return null;

  // Role distribution
  const roleCounts = {};
  crewmates.forEach(c => {
    roleCounts[c.role] = (roleCounts[c.role] || 0) + 1;
  });

  // Average difficulty
  const avgDifficulty =
    crewmates.reduce((sum, c) => sum + Number(c.difficulty || 0), 0) /
    crewmates.length;

  return (
    <div style={{ margin: "2em 0", padding: "1em", border: "1px solid #eee", borderRadius: 8 }}>
      <h3>Crew Summary</h3>
      <div>
        <b>Role Distribution:</b>
        <ul>
          {Object.entries(roleCounts).map(([role, count]) => (
            <li key={role}>
              {role}: {((count / crewmates.length) * 100).toFixed(1)}%
            </li>
          ))}
        </ul>
      </div>
      <div>
        <b>Average Difficulty:</b> {isNaN(avgDifficulty) ? "N/A" : avgDifficulty.toFixed(2)}
      </div>
      <hr />
      <div>
        <b>Total Members:</b> {crewmates.length}
      </div>
    </div>
  );
};

export default CrewSummaryStats;
