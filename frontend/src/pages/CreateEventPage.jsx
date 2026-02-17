// src/pages/CreateEventPage.jsx
import { useNavigate } from 'react-router-dom';
import EventForm from '../components/EventForm';
import api from '../api/axios';
import { useState } from 'react';

const CreateEventPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const { data } = await api.post('/events', values);
      navigate(`/events/${data.id}`);
      return {};
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to create event';
      setLoading(false);
      return { error: msg };
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Create New Event</h1>
        <p className="text-gray-500 mt-1">Fill in the details to share your event with the community.</p>
      </div>
      <div className="card p-6 sm:p-8">
        <EventForm onSubmit={handleSubmit} submitLabel="Create Event" loading={loading} />
      </div>
    </div>
  );
};

export default CreateEventPage;
