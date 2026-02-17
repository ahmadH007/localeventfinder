// src/components/EventCard.jsx
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const CATEGORY_COLORS = {
  Music:      'bg-purple-100 text-purple-700',
  Technology: 'bg-blue-100 text-blue-700',
  Food:       'bg-orange-100 text-orange-700',
  Sports:     'bg-green-100 text-green-700',
  Arts:       'bg-pink-100 text-pink-700',
  Business:   'bg-yellow-100 text-yellow-700',
  Education:  'bg-teal-100 text-teal-700',
  Other:      'bg-gray-100 text-gray-700',
};

const CATEGORY_EMOJIS = {
  Music: '🎵', Technology: '💻', Food: '🍕', Sports: '⚽',
  Arts: '🎨', Business: '💼', Education: '📚', Other: '📌',
};

const EventCard = ({ event }) => {
  const badgeClass = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Other;
  const emoji = CATEGORY_EMOJIS[event.category] || '📌';
  const formattedDate = format(new Date(event.date), 'EEE, MMM d, yyyy');

  return (
    <Link to={`/events/${event.id}`} className="card hover:shadow-md transition-shadow group block">
      {/* Header strip */}
      <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500" />

      <div className="p-5">
        {/* Category badge */}
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${badgeClass}`}>
            {emoji} {event.category}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            👥 {event._count?.attendances ?? 0}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 text-lg leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-2 mb-4">{event.description}</p>

        {/* Meta */}
        <div className="space-y-1.5 text-sm text-gray-600 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-2">
            <span>📅</span>
            <span>{formattedDate} · {event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📍</span>
            <span className="line-clamp-1">{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>👤</span>
            <span>by {event.creator?.name}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
