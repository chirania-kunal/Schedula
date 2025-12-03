const DailyActivity = require("../models/DailyActivity");
const Task = require("../models/Task");


// @desc    Get daily activity for a specific date
// @route   GET /api/daily-activity?date=YYYY-MM-DD
// @access  Private
exports.getDailyActivity = async (req, res) => {
  try {
    const { dateString } = req.body;

    if (!dateString) {
      return res.status(400).json({
        success: false,
        message: "dateString is required"
      });
    }

    // FIX: Build UTC dates manually — avoids IST ↔ UTC shift
    const dayStart = new Date(`${dateString}T00:00:00.000Z`);
    const dayEnd   = new Date(`${dateString}T23:59:59.999Z`);



    const daily = await DailyActivity.findOne({
      user: req.user.id,
      date: { $gte: dayStart, $lte: dayEnd }
    }).populate("tasks");

    if (!daily) {
      return res.status(200).json({
        success: true,
        data: {
          tasks: [],
          totalTasks: 0,
          totalHours: 0
        }
      });
    }

    return res.status(200).json({
      success: true,
      data: daily
    });

  } catch (error) {
    console.error("getDailyActivity error:", error);
    return res.status(500).json({
      success: false,
      message: "Cannot fetch daily activity",
      error: error.message
    });
  }
};





// @desc    Get monthly activity overview
// @route   GET /api/daily-activity/month?month=2025-01
// @access  Private
exports.getMonthlyActivity = async (req, res) => {
  try {
    const { month } = req.query;
    if (!month) {
      return res.status(400).json({ success: false, message: "Month is required (YYYY-MM)" });
    }

    const start = new Date(`${month}-01`);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    const dailyActivities = await DailyActivity.find({
      user: req.user.id,
      date: { $gte: start, $lte: end },
    }).sort({ date: 1 });

    return res.status(200).json({
      success: true,
      count: dailyActivities.length,
      data: dailyActivities,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Cannot fetch monthly activity",
      error: error.message,
    });
  }
};



// @desc    Force update daily stats (recalculates tasks for that day)
// @route   PUT /api/daily-activity/update?date=YYYY-MM-DD
// @access  Private
exports.updateDailyStats = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ success: false, message: "Date is required" });
    }

    const day = new Date(date);
    day.setHours(0, 0, 0, 0);

    const daily = await DailyActivity.findOne({ user: req.user.id, date: day });

    if (!daily) {
      return res.status(404).json({ success: false, message: "Daily record not found" });
    }

    const tasks = await Task.find({ _id: { $in: daily.tasks } });

    const updatedStats = {
      totalTasks: tasks.length,
      completedTasks: tasks.filter(t => t.status === "completed").length,
      missedTasks: tasks.filter(t => t.status === "missed").length,
      totalEffectiveMinutes: tasks
        .filter(t => t.status === "completed" && t.actualDurationMinutes)
        .reduce((sum, t) => sum + t.actualDurationMinutes, 0),
    };

    const updated = await DailyActivity.findByIdAndUpdate(
      daily._id,
      updatedStats,
      { new: true }
    );

    return res.status(200).json({
      success: true,
      data: updated
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Cannot update daily stats", error: error.message });
  }
};



// @desc    Get streaks (consecutive productive days)
// @route   GET /api/daily-activity/streak
// @access  Private
exports.getProductivityStreak = async (req, res) => {
  try {
    const records = await DailyActivity.find({ user: req.user.id }).sort({ date: 1 });

    if (records.length === 0) {
      return res.status(200).json({ success: true, streak: 0 });
    }

    let streak = 0;
    let maxStreak = 0;

    for (let i = 0; i < records.length; i++) {
      const today = records[i].date;
      const next = records[i + 1]?.date;

      streak++;

      if (next) {
        const diff = (next - today) / (1000 * 60 * 60 * 24);
        if (diff !== 1) {
          maxStreak = Math.max(maxStreak, streak);
          streak = 0;
        }
      }
    }

    maxStreak = Math.max(maxStreak, streak);

    return res.status(200).json({
      success: true,
      streak: maxStreak
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Cannot calculate streak",
      error: error.message
    });
  }
};



// @desc    Delete all daily activity (debug only)
// @route   DELETE /api/daily-activity
// @access  Private
exports.clearAllDailyActivity = async (req, res) => {
  try {
    await DailyActivity.deleteMany({ user: req.user.id });

    return res.status(200).json({
      success: true,
      message: "All daily activity records cleared."
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Cannot clear records", error: error.message });
  }
};
