// src/components/SearchFilter.jsx
const CATEGORIES = ['All', 'Music', 'Technology', 'Food', 'Sports', 'Arts', 'Business', 'Education', 'Other'];

const SearchFilter = ({ filters, onFilterChange, onReset }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Keyword search */}
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search events, locations…"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="input-field pl-9"
          />
        </div>

        {/* Date picker */}
        <input
          type="date"
          value={filters.date}
          onChange={(e) => onFilterChange('date', e.target.value)}
          className="input-field sm:w-44"
        />

        {/* Reset */}
        {(filters.search || filters.date || filters.category !== 'All') && (
          <button onClick={onReset} className="btn-secondary whitespace-nowrap">
            Clear
          </button>
        )}
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mt-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilterChange('category', cat)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filters.category === cat
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchFilter;
