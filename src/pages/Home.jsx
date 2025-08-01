import { useEffect, useState } from 'react';
import { supabase } from '../client';
import CrewmateCard from '../components/CrewmateCard';
import CrewSummaryStats from '../components/CrewSummaryStats';
import { Link } from 'react-router-dom';

const Home = () => {
  const [crewmates, setCrewmates] = useState([]);

  useEffect(() => {
    const fetchCrewmates = async () => {
      const { data } = await supabase.from('Crewmates').select().order('created_at', { ascending: false });
      setCrewmates(data);
    };
    fetchCrewmates();
  }, []);

  return (
    <div>
      <h1>Marvel Rivals Team:</h1>
      <Link to="/new">+ Add New Crewmate</Link>
      <CrewSummaryStats crewmates={crewmates} />
      <div>
        {crewmates.map((c) => (
          <CrewmateCard key={c.id} crewmate={c} />
        ))}
      </div>
    </div>
  );
};

export default Home;
