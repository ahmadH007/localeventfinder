// src/pages/ProfilePage.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from '../components/UI';
import api from '../api/axios';

const EventRow = ({ title, date, category, id }) => (
  <Link
    to={`/events/${id}`}
    className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
  >
    <div>
      <p className="font-medium text-gray-800 text-sm">{title}</p>
      <p className="text-xs text-gray-400 mt-0.5">{category} · {format(new Date(date), 'MMM d, yyyy')}</p>
    </div>
    <span className="text-gray-300 text-xs">→</span>
  </Link>
);

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => setProfile(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile header */}
      <div className="card p-6 sm:p-8 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 text-2xl font-bold flex items-center justify-center flex-shrink-0">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{profile?.name}</h1>
            <p className="text-gray-500">{profile?.email}</p>
            <p className="text-xs text-gray-400 mt-1">
              Member since {profile?.createdAt ? format(new Date(profile.createdAt), 'MMMM yyyy') : '—'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{profile?.events?.length ?? 0}</p>
            <p className="text-sm text-gray-500">Events Created</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{profile?.attendances?.length ?? 0}</p>
            <p className="text-sm text-gray-500">Events Joined</p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Created events */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">My Events</h2>
            <Link to="/events/new" className="text-blue-600 text-sm font-medium hover:underline">
              + New
            </Link>
          </div>
          {profile?.events?.length > 0 ? (
            profile.events.map((e) => (
              <EventRow key={e.id} {...e} />
            ))
          ) : (
            <p className="text-sm text-gray-400 py-4 text-center">You haven't created any events yet.</p>
          )}
        </div>

        {/* Attended events */}
        <div className="card p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Events I'm Attending</h2>
          {profile?.attendances?.length > 0 ? (
            profile.attendances.map((a) => (
              <EventRow key={a.id} {...a.event} />
            ))
          ) : (
            <p className="text-sm text-gray-400 py-4 text-center">You haven't joined any events yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
