// src/pages/EventDetailPage.jsx
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../hooks/useEvents';
import { PageLoader, Alert } from '../components/UI';
import api from '../api/axios';

const CATEGORY_COLORS = {
  Music: 'bg-purple-100 text-purple-700', Technology: 'bg-blue-100 text-blue-700',
  Food: 'bg-orange-100 text-orange-700',  Sports: 'bg-green-100 text-green-700',
  Arts: 'bg-pink-100 text-pink-700',      Business: 'bg-yellow-100 text-yellow-700',
  Education: 'bg-teal-100 text-teal-700', Other: 'bg-gray-100 text-gray-700',
};

const EventDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { event, loading, error, refetch } = useEvent(id);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);

  if (loading) return <PageLoader />;
  if (error) return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-center">
      <p className="text-red-500 text-lg">⚠️ {error}</p>
      <Link to="/" className="btn-secondary mt-4 inline-block">Back to Events</Link>
    </div>
  );
  if (!event) return null;

  const isOwner      = user?.id === event.creator?.id;
  const isAttending  = event.attendances?.some((a) => a.user?.id === user?.id);
  const formattedDate = format(new Date(event.date), 'EEEE, MMMM d, yyyy');
  const badgeClass   = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Other;

  const handleJoin = async () => {
    if (!user) return navigate('/login');
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      await api.post(`/events/${id}/join`);
      setActionSuccess('You joined this event! 🎉');
      refetch();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to join event');
    } finally {
      setActionLoading(false);
    }
  };

  const handleLeave = async () => {
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      await api.delete(`/events/${id}/join`);
      setActionSuccess('You left the event.');
      refetch();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to leave event');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
    try {
      await api.delete(`/events/${id}`);
      navigate('/', { replace: true });
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to delete event');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <Link to="/" className="text-sm text-gray-500 hover:text-blue-600 inline-flex items-center gap-1 mb-6">
        ← Back to events
      </Link>

      <div className="card overflow-visible">
        {/* Top stripe */}
        <div className="h-3 bg-gradient-to-r from-blue-500 to-indigo-500" />

        <div className="p-6 sm:p-8">
          {/* Category + attendee count */}
          <div className="flex items-center justify-between mb-4">
            <span className={`inline-flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full ${badgeClass}`}>
              {event.category}
            </span>
            <span className="text-sm text-gray-500">
              👥 {event._count?.attendances ?? 0} attending
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
          <p className="text-gray-500 text-sm mb-6">
            Created by <span className="font-medium text-gray-700">{event.creator?.name}</span>
          </p>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">{event.description}</p>

          {/* Meta grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 bg-gray-50 rounded-xl p-5">
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Date & Time</p>
              <p className="font-medium text-gray-800">📅 {formattedDate}</p>
              <p className="text-gray-600">🕐 {event.time}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Location</p>
              <p className="font-medium text-gray-800">📍 {event.location}</p>
            </div>
          </div>

          {/* Feedback */}
          {actionError   && <Alert type="error"   className="mb-4">{actionError}</Alert>}
          {actionSuccess && <Alert type="success"  className="mb-4">{actionSuccess}</Alert>}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            {/* Guest: prompt to login */}
            {!user && (
              <Link to="/login" className="btn-primary">
                Sign in to Join this Event
              </Link>
            )}

            {/* Logged-in, not owner */}
            {user && !isOwner && (
              isAttending ? (
                <button onClick={handleLeave} disabled={actionLoading} className="btn-danger">
                  {actionLoading ? 'Leaving…' : 'Leave Event'}
                </button>
              ) : (
                <button onClick={handleJoin} disabled={actionLoading} className="btn-primary">
                  {actionLoading ? 'Joining…' : 'Join Event'}
                </button>
              )
            )}

            {/* Owner controls */}
            {isOwner && (
              <>
                <Link to={`/events/${id}/edit`} className="btn-secondary">
                  ✏️ Edit Event
                </Link>
                <button onClick={handleDelete} className="btn-danger">
                  🗑️ Delete Event
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Attendees list */}
      {event.attendances?.length > 0 && (
        <div className="card mt-6 p-6">
          <h2 className="font-semibold text-gray-800 mb-4">
            Attendees ({event.attendances.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {event.attendances.map((a) => (
              <div key={a.id} className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
                <div className="w-6 h-6 rounded-full bg-blue-200 text-blue-700 text-xs font-bold flex items-center justify-center">
                  {a.user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-gray-700">{a.user?.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EventDetailPage;
