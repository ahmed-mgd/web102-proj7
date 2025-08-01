import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import CrewmateForm from '../components/CrewmateForm';

const EditCrewmate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', role: '', difficulty: '', description: '' });

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from('Crewmates').select().eq('id', id).single();
      setFormData(data);
    };
    fetch();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await supabase.from('Crewmates').update(formData).eq('id', id);
    navigate('/');
  };

  const handleDelete = async () => {
    await supabase.from('Crewmates').delete().eq('id', id);
    navigate('/');
  };

  return (
    <CrewmateForm
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleUpdate}
      submitLabel="Update Crewmate"
      allowDelete={true}
      handleDelete={handleDelete}
    />
  );
};

export default EditCrewmate;
