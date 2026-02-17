// src/pages/EditEventPage.jsx
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../hooks/useEvents';
import EventForm from '../components/EventForm';
import { PageLoader, Alert } from '../components/UI';
import api from '../api/axios';

const EditEventPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { event, loading, error } = useEvent(id);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  // Guard: redirect if not the owner once event loads
  useEffect(() => {
    if (event && user && event.creator?.id !== user.id) {
      setAuthError('You are not the owner of this event.');
    }
  }, [event, user]);

  const handleSubmit = async (values) => {
    setSubmitLoading(true);
    try {
      await api.put(`/events/${id}`, values);
      navigate(`/events/${id}`);
      return {};
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to update event';
      setSubmitLoading(false);
      return { error: msg };
    }
  };

  if (loading) return <PageLoader />;
  if (error) return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      <p className="text-red-500">⚠️ {error}</p>
      <Link to="/" className="btn-secondary mt-4 inline-block">Back</Link>
    </div>
  );

  if (authError) return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Alert type="error">{authError}</Alert>
      <Link to={`/events/${id}`} className="btn-secondary mt-4 inline-block">Back to Event</Link>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <Link to={`/events/${id}`} className="text-sm text-gray-500 hover:text-blue-600 inline-flex items-center gap-1 mb-3">
          ← Back to event
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Edit Event</h1>
        <p className="text-gray-500 mt-1">Update the details below and save your changes.</p>
      </div>
      <div className="card p-6 sm:p-8">
        {event && (
          <EventForm
            initialValues={event}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
            loading={submitLoading}
          />
        )}
      </div>
    </div>
  );
};

export default EditEventPage;
