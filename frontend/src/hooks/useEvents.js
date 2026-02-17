// src/hooks/useEvents.js
import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Active filters
  const [filters, setFilters] = useState({ search: '', category: 'All', date: '' });

  const fetchEvents = useCallback(async (activeFilters = filters) => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (activeFilters.search) params.search = activeFilters.search;
      if (activeFilters.category && activeFilters.category !== 'All') params.category = activeFilters.category;
      if (activeFilters.date) params.date = activeFilters.date;

      const { data } = await api.get('/events', { params });
      setEvents(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchEvents(filters);
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({ search: '', category: 'All', date: '' });
  };

  return { events, loading, error, filters, updateFilter, resetFilters, refetch: fetchEvents };
};

export const useEvent = (id) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvent = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(`/events/${id}`);
      setEvent(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load event');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchEvent();
  }, [fetchEvent]);

  return { event, loading, error, refetch: fetchEvent };
};
