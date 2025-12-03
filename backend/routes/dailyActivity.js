const express = require("express");
const router = express.Router();

const {
  getDailyActivity,
  getMonthlyActivity,
  updateDailyStats,
  getProductivityStreak,
  clearAllDailyActivity
} = require("../controllers/dailyAcitvity");

const { auth } = require("../middlewares/auth"); // Authentication middleware



// @route   GET /api/daily-activity
// @desc    Get activity for a specific date
// @access  Private
router.post("/", auth, getDailyActivity);


// @route   GET /api/daily-activity/month
// @desc    Get monthly summary of all days
// @access  Private
router.get("/month", auth, getMonthlyActivity);


// @route   PUT /api/daily-activity/update
// @desc    Recalculate stats for a given date
// @access  Private
router.put("/update", auth, updateDailyStats);


// @route   GET /api/daily-activity/streak
// @desc    Get productivity streak
// @access  Private
router.get("/streak", auth, getProductivityStreak);


// @route   DELETE /api/daily-activity
// @desc    Clear all daily activity (debug only)
// @access  Private
router.delete("/", auth, clearAllDailyActivity);


// Export router
module.exports = router;
