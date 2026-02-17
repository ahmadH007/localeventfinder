// src/middleware/validate.js
// Input validation rules using express-validator
const { body, validationResult } = require('express-validator');

// Run validations and return 400 if any fail
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// --- Auth Validators ---
const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginRules = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// --- Event Validators ---
const eventRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }).withMessage('Title must be under 150 characters'),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 2000 }).withMessage('Description must be under 2000 characters'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('date').isISO8601().withMessage('Date must be a valid ISO date (YYYY-MM-DD)'),
  body('time').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Time must be in HH:MM format'),
  body('category').trim().notEmpty().withMessage('Category is required').isIn([
    'Music', 'Technology', 'Food', 'Sports', 'Arts', 'Business', 'Education', 'Other'
  ]).withMessage('Category must be one of: Music, Technology, Food, Sports, Arts, Business, Education, Other'),
];

module.exports = { validate, registerRules, loginRules, eventRules };
