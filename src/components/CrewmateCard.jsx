import { Link } from 'react-router-dom';

const CrewmateCard = ({ crewmate }) => {
  return (
    <div style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
      <h2>{crewmate.name}</h2>
      <p>Role: {crewmate.role}</p>
      <p>Difficulty: {crewmate.difficulty}</p>
      <Link to={`/details/${crewmate.id}`}>View</Link> | <Link to={`/edit/${crewmate.id}`}>Edit</Link>
    </div>
  );
};

export default CrewmateCard;
