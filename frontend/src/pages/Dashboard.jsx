import React, { useEffect, useState } from 'react';
import { fetchTasks, startTask, stopTask, createTask } from '../services/taskService';
import { getDailyActivityByDate } from '../services/dailyActivityService';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [todaySummary, setTodaySummary] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [tasksRes, dailyRes] = await Promise.all([
        fetchTasks(),
        getDailyActivityByDate(new Date().toISOString().slice(0, 10)),
      ]);

      setTasks(tasksRes.data?.data || tasksRes.data || []);
      setTodaySummary(dailyRes.data?.data || dailyRes.data || null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStart = async (taskId) => {
    try {
      await startTask(taskId);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to start task');
    }
  };

  const handleStop = async (taskId) => {
    try {
      await stopTask(taskId);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to stop task');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    try {
      const now = new Date();
      const end = new Date(now.getTime() + 30 * 60 * 1000);
      await createTask({
        title: newTaskTitle.trim(),
        status: 'pending',
        scheduledStart: now,
        scheduledEnd: end,
      });
      setNewTaskTitle('');
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  return (
    <div className="w-11/12 max-w-maxContent mx-auto mt-6">
      <h1 className="text-2xl font-heading text-blue-500 mb-4">Dashboard</h1>

      {error && (
        <div className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      {/* Summary */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm">
          <div className="text-brown-500 text-sm">Today's Focus Time</div>
          <div className="text-2xl font-semibold">{todaySummary?.totalEffectiveMinutes ?? 0}m</div>
        </div>
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm">
          <div className="text-brown-500 text-sm">Tasks Completed</div>
          <div className="text-2xl font-semibold">{todaySummary?.completedTasks ?? 0}</div>
        </div>
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm">
          <div className="text-brown-500 text-sm">Active Task</div>
          <div className="text-2xl font-semibold">{tasks.find(t => t.status === 'in-progress')?.title || '—'}</div>
        </div>
      </div>

      {/* New Task */}
      <form onSubmit={handleCreate} className="mb-4 flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2 text-sm border-gray-300"
          placeholder="New task title"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-4 rounded">Add</button>
      </form>

      {/* Tasks */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Your Tasks</h2>
          {loading && <div className="text-sm text-brown-500">Loading...</div>}
        </div>
        {tasks.length === 0 ? (
          <div className="text-sm text-brown-500">No tasks yet</div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {tasks.map(task => (
              <li key={task._id || task.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{task.title}</div>
                  <div className="text-xs text-brown-500">{task.actualDurationMinutes ?? 0}m tracked</div>
                </div>
                <div className="flex items-center gap-2">
                  {task.status === 'in-progress' ? (
                    <button onClick={() => handleStop(task._id || task.id)} className="px-3 py-1 rounded bg-blue-500 hover:bg-blue-600 text-white text-sm">Stop</button>
                  ) : (
                    <button onClick={() => handleStart(task._id || task.id)} className="px-3 py-1 rounded bg-orange-500 hover:bg-orange-600 text-white text-sm">Start</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

