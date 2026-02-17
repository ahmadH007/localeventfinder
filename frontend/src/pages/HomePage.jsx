// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../hooks/useEvents';
import EventCard from '../components/EventCard';
import SearchFilter from '../components/SearchFilter';
import { PageLoader, EmptyState } from '../components/UI';

const HomePage = () => {
  const { user } = useAuth();
  const { events, loading, error, filters, updateFilter, resetFilters } = useEvents();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Discover Events Near You
        </h1>
        <p className="text-lg text-gray-500 mb-6 max-w-xl mx-auto">
          Browse local events, join the ones you love, or share your own with the community.
        </p>
        {!user && (
          <div className="flex justify-center gap-3">
            <Link to="/register" className="btn-primary">
              Get Started — it's free
            </Link>
            <Link to="/login" className="btn-secondary">
              Sign in
            </Link>
          </div>
        )}
        {user && (
          <Link to="/events/new" className="btn-primary inline-block">
            + Create an Event
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6">
        <SearchFilter filters={filters} onFilterChange={updateFilter} onReset={resetFilters} />
      </div>

      {/* Content */}
      {loading ? (
        <PageLoader />
      ) : error ? (
        <div className="text-center py-10 text-red-500">⚠️ {error}</div>
      ) : events.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No events found"
          message="Try adjusting your search or clearing the filters."
          action={
            <button onClick={resetFilters} className="btn-secondary">
              Clear filters
            </button>
          }
        />
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">
            {events.length} event{events.length !== 1 ? 's' : ''} found
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;
