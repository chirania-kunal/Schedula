const Task = require('../models/Task'); 
const DailyActivity = require('../models/DailyActivity');
// const { processRecurringTasks } = require('../utils/recurringTasks');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
// @desc    Get all tasks for logged-in user
// @route   GET /api/v1/tasks/getTasks
// @access  Private

exports.getTasks = async (req, res) => {
  try {
    // req.user.id is coming from the auth middleware
    const userId = req.user.id;

    const { status, category, startDate, endDate, isRecurring } = req.query;

    let query = { user: userId }; // <-- CORRECT

    if (status) query.status = status;
    if (category) query.category = category;
    if (isRecurring !== undefined)
      query.isRecurring = isRecurring === "true";

    if (startDate || endDate) {
      query.scheduledStart = {};
      if (startDate) query.scheduledStart.$gte = new Date(startDate);
      if (endDate) query.scheduledStart.$lte = new Date(endDate);
    }

    const tasks = await Task.find(query).sort({ scheduledStart: 1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error("GetTasks Error:", error);
    return res.status(500).json({
      success: false,
      message: "Cannot fetch tasks",
    });
  }
};

// exports.getTasks = async (req, res) => {
//   try {
//     console.log(req);
//     const userId = req.user.id;
//     // const { date } = req.query.dateString;
//     const { date } = req.body.dateString;

//     // console.log(date);
//     if (!date) {
//       return res.status(400).json({
//         success: false,
//         message: "Date is required",
//       });
//     }

//     // Find daily activity for user and specific date
//     const dailyActivity = await DailyActivity.findOne({
//       user: userId,
//       date: date, // stored as "YYYY-MM-DD"
//     }).populate("tasks"); // populate each ObjectId with full Task document

//     // If no tasks exist for that date
//     if (!dailyActivity) {
//       return res.status(200).json({
//         success: true,
//         tasks: [],
//         totalTasks: 0,
//         totalHours: 0,
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       tasks: dailyActivity.tasks,
//       totalTasks: dailyActivity.totalTasks,
//       totalHours: dailyActivity.totalHours,
//     });

//   } catch (error) {
//     console.error("GetTasks Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Cannot fetch tasks",
//       error: error.message,
//     });
//   }
// };



// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Cannot fetch task', error: error.message });
  }
};



const convertToISO = (dateString) => {
  const [datePart, timePart] = dateString.split(" ");
  const [day, month, year] = datePart.split("-");
  return new Date(`${year}-${month}-${day}T${timePart}:00`);
};


// @desc    Create task
// @route   POST /api/tasks
// @access  Private
exports.createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      scheduledStart,
      scheduledEnd,
      date,               // from frontend as YYYY-MM-DD
      productivityScore,
    } = req.body;

    console.log(date);

    if (!title || !scheduledStart || !scheduledEnd || !date) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Attach user to task
    const userId = req.user.id;

    // Convert to Date objects
    const startDate = new Date(scheduledStart);
    const endDate = new Date(scheduledEnd);

    if (isNaN(startDate) || isNaN(endDate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format for scheduledStart/scheduledEnd",
      });
    }

    if (endDate <= startDate) {
      return res.status(400).json({
        success: false,
        message: "Scheduled end time must be after start time",
      });
    }

    // Calculate duration in hours
    const hours = (endDate - startDate) / (1000 * 60 * 60);

    // 1️⃣ Create Task document
    const task = await Task.create({
      user: userId,
      title,
      description,
      category,
      scheduledStart: startDate,
      scheduledEnd: endDate,
      status: "scheduled",
      productivityScore: productivityScore || null,
      hours,
    });

    // 2️⃣ Normalize date for DailyActivity (you can store as string or Date)
    // If your DailyActivity.date is a string (e.g. "2025-11-27"), use `date` directly.
    // If it's a Date, convert:
    // const day = new Date(date); day.setHours(0, 0, 0, 0);

    const normalizedDate = date.split("T")[0]; 
    console.log(normalizedDate);

    const dailyActivity = await DailyActivity.findOneAndUpdate(
      {
        user: userId,
        date: normalizedDate, // assuming schema: date: String (like "2025-11-27")
      },
      {
        $push: { tasks: task._id },            // <-- push ObjectId, NOT object
        $inc: { totalTasks: 1, totalHours: hours },
      },
      { new: true, upsert: true }
    );

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
      totalTasks: dailyActivity.totalTasks,
      totalHours: dailyActivity.totalHours,
    });
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Cannot create task",
      error: error.message,
    });
  }
};


// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    if (req.body.scheduledStart && req.body.scheduledEnd && req.body.scheduledEnd <= req.body.scheduledStart) {
      return res.status(400).json({ success: false, message: 'Scheduled end time must be after start time' });
    }
    if (req.body.actualStart && req.body.actualEnd && req.body.actualEnd <= req.body.actualStart) {
      return res.status(400).json({ success: false, message: 'Actual end time must be after start time' });
    }

    const oldDate = new Date(task.scheduledStart);
    oldDate.setHours(0, 0, 0, 0);

    task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    const newDate = new Date(task.scheduledStart);
    newDate.setHours(0, 0, 0, 0);

    if (oldDate.getTime() !== newDate.getTime()) {
      await DailyActivity.findOneAndUpdate(
        { user: req.user.id, date: oldDate },
        { $pull: { tasks: task._id } }
      );

      await DailyActivity.findOneAndUpdate(
        { user: req.user.id, date: newDate },
        { $push: { tasks: task._id }, $inc: { totalTasks: 1 } },
        { upsert: true }
      );
    }

    await updateDailyActivityStats(req.user.id, newDate);

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Cannot update task', error: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
exports.deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user.id;

    if (!taskId) {
      return res.status(400).json({
        success: false,
        message: "Missing taskID",
      });
    }

    const task = await Task.findOne({ _id: taskId, user: userId });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Normalize date
    const taskDate = new Date(task.scheduledStart);
    taskDate.setHours(0, 0, 0, 0);

    // Build safe date range
    const start = new Date(taskDate);
    start.setHours(0, 0, 0, 0);

    const end = new Date(taskDate);
    end.setHours(23, 59, 59, 999);

    // 1️⃣ Delete the task
    await Task.findByIdAndDelete(taskId);

    // 2️⃣ Pull reference safely using date range
    await DailyActivity.findOneAndUpdate(
      { user: userId, date: { $gte: start, $lte: end } },
      { $pull: { tasks: taskId }, $inc: { totalTasks: -1 } }
    );

    // 3️⃣ Recalculate stats after deletion
    await updateDailyActivityStats(userId, taskDate);

    // 4️⃣ Fetch updated populated DailyActivity safely
    const updatedDailyActivity = await DailyActivity.findOne({
      user: userId,
      date: { $gte: start, $lte: end },
    })
      .populate("tasks")
      .lean();

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: updatedDailyActivity,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Cannot delete task",
      error: error.message,
    });
  }
};




// @desc    Start task timer
// @route   PUT /api/tasks/:id/start
// @access  Private
exports.startTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    if (task.status === 'completed') {
      return res.status(400).json({ success: false, message: 'Cannot start a completed task' });
    }

    task.status = 'in-progress';
    task.actualStart = new Date();
    await task.save();

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Cannot start task', error: error.message });
  }
};

// @desc    Stop task timer
// @route   PUT /api/tasks/:id/stop
// @access  Private
exports.stopTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    if (task.status !== 'in-progress') {
      return res.status(400).json({ success: false, message: 'Task is not in progress' });
    }

    task.status = 'completed';
    task.actualEnd = new Date();
    await task.save();

    const taskDate = new Date(task.scheduledStart);
    taskDate.setHours(0, 0, 0, 0);
    await updateDailyActivityStats(req.user.id, taskDate);

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Cannot stop task', error: error.message });
  }
};

// Helper function to update DailyActivity stats
const updateDailyActivityStats = async (userId, date) => {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);

    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const dailyActivity = await DailyActivity.findOne({
      user: userId,
      date: { $gte: start, $lte: end }
    });


  if (dailyActivity) {
    const tasks = await Task.find({ _id: { $in: dailyActivity.tasks } });

    const updatedData = {
      totalTasks: tasks.length,
      completedTasks: tasks.filter(task => task.status === 'completed').length,
      missedTasks: tasks.filter(task => task.status === 'missed').length,
      totalEffectiveMinutes: tasks
        .filter(task => task.status === 'completed' && task.actualDurationMinutes)
        .reduce((sum, task) => sum + task.actualDurationMinutes, 0)
    };

    await DailyActivity.findByIdAndUpdate(dailyActivity._id, updatedData);
  }
};
