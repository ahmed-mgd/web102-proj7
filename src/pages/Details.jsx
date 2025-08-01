import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';

const Details = () => {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from('Crewmates').select().eq('id', id).single();
      setCrewmate(data);
    };
    fetch();
  }, [id]);

  if (!crewmate) return <p>Loading...</p>;

  return (
    <div>
      <h2>{crewmate.name}</h2>
      <p>Role: {crewmate.role}</p>
      <p>Difficulty: {crewmate.difficulty}</p>
      {crewmate.description && (
        <div style={{ margin: "1em 0", background: "#181b2a", padding: "1em", borderRadius: "8px" }}>
          <b>Description:</b>
          <div style={{ marginTop: "0.5em" }}>{crewmate.description}</div>
        </div>
      )}
      <Link to={`/edit/${crewmate.id}`}>Edit</Link>
    </div>
  );
};

export default Details;