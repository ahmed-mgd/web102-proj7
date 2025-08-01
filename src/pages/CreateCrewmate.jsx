import { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';
import CrewmateForm from '../components/CrewmateForm';

const CreateCrewmate = () => {
  const [formData, setFormData] = useState({ name: '', role: '', difficulty: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from('Crewmates').insert([formData]);
    navigate('/');
  };

  return (
    <CrewmateForm
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleSubmit}
      submitLabel="Create Crewmate"
    />
  );
};

export default CreateCrewmate;
