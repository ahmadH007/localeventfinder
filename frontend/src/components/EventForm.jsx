// src/components/EventForm.jsx
import { useState } from 'react';
import { Alert } from './UI';

const CATEGORIES = ['Music', 'Technology', 'Food', 'Sports', 'Arts', 'Business', 'Education', 'Other'];

const EventForm = ({ initialValues = {}, onSubmit, submitLabel = 'Save Event', loading = false }) => {
  const [values, setValues] = useState({
    title:       initialValues.title || '',
    description: initialValues.description || '',
    location:    initialValues.location || '',
    date:        initialValues.date ? initialValues.date.slice(0, 10) : '',
    time:        initialValues.time || '',
    category:    initialValues.category || 'Other',
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const result = await onSubmit(values);
    if (result?.error) setError(result.error);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <Alert type="error">{error}</Alert>}

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          placeholder="Give your event a clear, descriptive name"
          required
          className="input-field"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          rows={4}
          placeholder="Describe the event — what to expect, who should come…"
          required
          className="input-field resize-none"
        />
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
        <input
          name="location"
          value={values.location}
          onChange={handleChange}
          placeholder="Venue name and address"
          required
          className="input-field"
        />
      </div>

      {/* Date + Time (side by side) */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
          <input
            type="date"
            name="date"
            value={values.date}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
          <input
            type="time"
            name="time"
            value={values.time}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
        <select name="category" value={values.category} onChange={handleChange} required className="input-field">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
        {loading ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
};

export default EventForm;
