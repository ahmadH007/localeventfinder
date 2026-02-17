// src/routes/events.js
const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  joinEvent,
  leaveEvent,
} = require('../controllers/eventsController');
const { protect } = require('../middleware/auth');
const { eventRules, validate } = require('../middleware/validate');

// GET  /api/events          — public (guests + logged-in users)
router.get('/', getEvents);

// GET  /api/events/:id      — public
router.get('/:id', getEventById);

// POST /api/events          — authenticated only
router.post('/', protect, eventRules, validate, createEvent);

// PUT  /api/events/:id      — authenticated + owner only
router.put('/:id', protect, eventRules, validate, updateEvent);

// DELETE /api/events/:id    — authenticated + owner only
router.delete('/:id', protect, deleteEvent);

// POST /api/events/:id/join — authenticated only
router.post('/:id/join', protect, joinEvent);

// DELETE /api/events/:id/join — authenticated only
router.delete('/:id/join', protect, leaveEvent);

module.exports = router;
