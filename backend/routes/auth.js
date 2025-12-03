const express = require('express');
const router = express.Router();

const { 
  signUp,  
  login, 
  getMe,
  updateProfile,
  updatePassword
} = require('../controllers/auth');

const { auth } = require('../middlewares/auth');
// const setUserTimezone = require('../middleware/setUserTimeZone');

// router.use(setUserTimezone);

// ==========================
// 🔓 Public Routes
// ==========================
router.post('/signUp', signUp);      // Register a new user
router.post('/login', login);        // Login and get token


// ==========================
// 🔒 Protected Routes
// ==========================
router.get('/getMe', auth, getMe);                      // Get current user's profile

module.exports = router;
