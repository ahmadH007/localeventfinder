// src/controllers/eventsController.js
const prisma = require('../prisma/client');

// Shared select shape to avoid repetition
const eventSelect = {
  id: true,
  title: true,
  description: true,
  location: true,
  date: true,
  time: true,
  category: true,
  createdAt: true,
  creator: { select: { id: true, name: true, email: true } },
  attendances: {
    include: { user: { select: { id: true, name: true } } },
  },
  _count: { select: { attendances: true } },
};

// GET /api/events
// Supports ?search=&category=&date= query params
const getEvents = async (req, res) => {
  try {
    const { search, category, date } = req.query;

    const where = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (category && category !== 'All') {
      where.category = category;
    }

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      where.date = { gte: start, lte: end };
    }

    const events = await prisma.event.findMany({
      where,
      select: eventSelect,
      orderBy: { date: 'asc' },
    });

    res.json(events);
  } catch (err) {
    console.error('GetEvents error:', err);
    res.status(500).json({ message: 'Failed to fetch events' });
  }
};

// GET /api/events/:id
const getEventById = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: Number(req.params.id) },
      select: eventSelect,
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(event);
  } catch (err) {
    console.error('GetEventById error:', err);
    res.status(500).json({ message: 'Failed to fetch event' });
  }
};

// POST /api/events  (protected)
const createEvent = async (req, res) => {
  try {
    const { title, description, location, date, time, category } = req.body;

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location,
        date: new Date(date),
        time,
        category,
        creatorId: req.user.id,
      },
      select: eventSelect,
    });

    res.status(201).json(event);
  } catch (err) {
    console.error('CreateEvent error:', err);
    res.status(500).json({ message: 'Failed to create event' });
  }
};

// PUT /api/events/:id  (protected — owner only)
const updateEvent = async (req, res) => {
  try {
    const eventId = Number(req.params.id);

    // Check ownership
    const existing = await prisma.event.findUnique({ where: { id: eventId } });
    if (!existing) return res.status(404).json({ message: 'Event not found' });
    if (existing.creatorId !== req.user.id) {
      return res.status(403).json({ message: 'You are not the owner of this event' });
    }

    const { title, description, location, date, time, category } = req.body;

    const updated = await prisma.event.update({
      where: { id: eventId },
      data: {
        title,
        description,
        location,
        date: new Date(date),
        time,
        category,
      },
      select: eventSelect,
    });

    res.json(updated);
  } catch (err) {
    console.error('UpdateEvent error:', err);
    res.status(500).json({ message: 'Failed to update event' });
  }
};

// DELETE /api/events/:id  (protected — owner only)
const deleteEvent = async (req, res) => {
  try {
    const eventId = Number(req.params.id);

    const existing = await prisma.event.findUnique({ where: { id: eventId } });
    if (!existing) return res.status(404).json({ message: 'Event not found' });
    if (existing.creatorId !== req.user.id) {
      return res.status(403).json({ message: 'You are not the owner of this event' });
    }

    await prisma.event.delete({ where: { id: eventId } });

    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    console.error('DeleteEvent error:', err);
    res.status(500).json({ message: 'Failed to delete event' });
  }
};

// POST /api/events/:id/join  (protected)
const joinEvent = async (req, res) => {
  try {
    const eventId = Number(req.params.id);
    const userId = req.user.id;

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Prevent creator from joining their own event as attendee
    if (event.creatorId === userId) {
      return res.status(400).json({ message: 'You cannot join your own event' });
    }

    // Check if already joined
    const existing = await prisma.attendance.findUnique({
      where: { userId_eventId: { userId, eventId } },
    });
    if (existing) {
      return res.status(409).json({ message: 'You have already joined this event' });
    }

    await prisma.attendance.create({ data: { userId, eventId } });

    // Return the updated event
    const updated = await prisma.event.findUnique({
      where: { id: eventId },
      select: eventSelect,
    });

    res.status(201).json({ message: 'Joined event successfully', event: updated });
  } catch (err) {
    console.error('JoinEvent error:', err);
    res.status(500).json({ message: 'Failed to join event' });
  }
};

// DELETE /api/events/:id/join  (protected)
const leaveEvent = async (req, res) => {
  try {
    const eventId = Number(req.params.id);
    const userId = req.user.id;

    const attendance = await prisma.attendance.findUnique({
      where: { userId_eventId: { userId, eventId } },
    });

    if (!attendance) {
      return res.status(404).json({ message: "You haven't joined this event" });
    }

    await prisma.attendance.delete({
      where: { userId_eventId: { userId, eventId } },
    });

    const updated = await prisma.event.findUnique({
      where: { id: eventId },
      select: eventSelect,
    });

    res.json({ message: 'Left event successfully', event: updated });
  } catch (err) {
    console.error('LeaveEvent error:', err);
    res.status(500).json({ message: 'Failed to leave event' });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  joinEvent,
  leaveEvent,
};
