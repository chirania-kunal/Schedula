import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../services/operations/authAPI";

const Profile = () => {
  const { token } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    jobTitle: "",
    company: "",
    bio: "",
  });

  // ---------------- TEMP MOCK DATA FOR UI (Replace later with backend) ----------------
  const mockStats = {
    streakDays: 12,
    bestStreak: 27,
    productivityScore: 82,
    weeklyCompletion: 78,
    monthlyProductiveDays: 21,
    totalFocusedHours: 147,
    totalTasksCompleted: 392,
  };

  const mockCategoryBreakdown = [
    { name: "Work", hours: 12 },
    { name: "Study", hours: 8 },
    { name: "Personal", hours: 5 },
    { name: "Health", hours: 3 },
  ];

  const mockAchievements = [
    { id: 1, label: "Early Bird" },
    { id: 2, label: "Weekly Warrior" },
    { id: 3, label: "Focus Master" },
    { id: 4, label: "Call Ready" },
  ];

  const mockHeatmap = [
    0, 1, 2, 3, 4, 2, 1,
    0, 0, 1, 3, 4, 1, 0,
    2, 3, 4, 4, 3, 2, 1,
    0, 1, 2, 0, 1, 3, 4,
    1, 2, 3, 2, 1, 0, 0,
  ];

  const intensityToClass = (v) => {
    if (v === 0) return "bg-cream-200";
    if (v === 1) return "bg-orange-200";
    if (v === 2) return "bg-orange-300";
    if (v === 3) return "bg-orange-400";
    return "bg-orange-600";
  };
  // ------------------------------------------------------------------------------------

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    await getProfile(dispatch, setFormData, token);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const fullName = `${formData.firstName} ${formData.lastName}`.trim();
  const avatarInitial = formData.firstName?.[0]?.toUpperCase() || "U";

  const maxHours = Math.max(...mockCategoryBreakdown.map((c) => c.hours));

  return (
    <div className="min-h-screen bg-cream-300 py-10 px-6">

      {/* ------------------ MAIN CONTAINER FOR CONSISTENCY ------------------ */}
      <div className="w-11/12 max-w-maxContent mx-auto">

        {/* TOP CARD */}
        <div className="bg-cream-50 rounded-xl border-gray-200  shadow-lg p-8 border ">
          <h1 className="text-3xl font-semibold text-brown-500 mb-8">
            Profile Settings
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* LEFT CARD */}
            <div className="flex flex-col items-center text-center border border-cream-300 rounded-lg p-6 shadow-sm bg-cream-50">
              <div className="h-24 w-24 flex items-center justify-center rounded-full bg-orange-400 text-white text-3xl font-semibold mb-3">
                {avatarInitial}
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div>
                    <label className="block text-sm text-orange-800">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-cream-300 rounded-md px-3 py-2 bg-cream-50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-orange-800">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-cream-300 rounded-md px-3 py-2 bg-cream-50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-orange-800">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-cream-300 rounded-md px-3 py-2 bg-cream-50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-orange-800">Job Title</label>
                    <input
                      type="text"
                      name="jobTitle"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-cream-300 rounded-md px-3 py-2 bg-cream-50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm text-orange-800">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-cream-300 rounded-md px-3 py-2 bg-cream-50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm text-orange-800">Bio</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      rows="4"
                      className="mt-1 block w-full border border-cream-300 rounded-md px-3 py-2 bg-cream-50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={updating}
                    className="bg-orange-500 text-white px-6 py-2 rounded-md shadow hover:bg-orange-600 disabled:opacity-50 transition duration-150"
                  >
                    {updating ? "Updating..." : "Update Profile"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* --------------------------- NEW SECTIONS BELOW --------------------------- */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* STREAK CARD */}
          <div className="bg-cream-50 border border-cream-200 p-5 rounded-xl shadow">
            <p className="text-sm font-semibold text-orange-700">🔥 Current Streak</p>
            <div className="flex items-end mt-3 gap-2">
              <h2 className="text-4xl font-bold text-orange-800">{mockStats.streakDays}</h2>
              <p className="text-orange-600">days</p>
            </div>
            <p className="text-xs text-orange-500 mt-1">
              Best Streak: {mockStats.bestStreak} days
            </p>
          </div>

          {/* PRODUCTIVITY CARD */}
          <div className="bg-cream-50 border border-cream-200 p-5 rounded-xl shadow">
            <p className="text-sm font-semibold text-orange-700">📈 Productivity Score</p>
            <h2 className="text-3xl font-bold text-orange-800 mt-3">
              {mockStats.productivityScore}%
            </h2>
            <p className="text-xs text-orange-600 mt-1">
              Weekly Completion: {mockStats.weeklyCompletion}%
            </p>
          </div>

          {/* LIFETIME CARD */}
          <div className="bg-cream-50 border border-cream-200 p-5 rounded-xl shadow">
            <p className="text-sm font-semibold text-orange-700">📊 Lifetime Stats</p>
            <p className="text-sm mt-3 text-orange-700">
              Focused Hours: <span className="font-bold">{mockStats.totalFocusedHours}</span>
            </p>
            <p className="text-sm text-orange-700">
              Tasks Completed: <span className="font-bold">{mockStats.totalTasksCompleted}</span>
            </p>
          </div>
        </div>

        {/* HEATMAP */}
        <div className="mt-10 bg-cream-50 p-6 rounded-xl border border-cream-200 shadow">
          <p className="text-sm font-semibold text-orange-700">🗓️ Consistency Heatmap</p>
          <div className="grid grid-cols-7 gap-1 mt-4">
            {mockHeatmap.map((value, index) => (
              <div key={index} className={`h-4 w-4 rounded ${intensityToClass(value)}`} />
            ))}
          </div>
        </div>

        {/* CATEGORY BREAKDOWN */}
        <div className="mt-10 bg-cream-50 p-6 rounded-xl border border-cream-200 shadow">
          <p className="text-sm font-semibold text-orange-700">⏳ Time by Category</p>
          <div className="mt-4 space-y-3">
            {mockCategoryBreakdown.map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-orange-800">{c.name}</span>
                  <span className="text-orange-700">{c.hours}h</span>
                </div>
                <div className="h-2 bg-cream-200 rounded-full mt-1">
                  <div
                    className="h-2 bg-orange-500 rounded-full"
                    style={{ width: `${(c.hours / maxHours) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="mt-10 bg-cream-50 p-6 rounded-xl border border-cream-200 shadow">
          <p className="text-sm font-semibold text-orange-700">🏅 Achievements</p>

          <div className="flex flex-wrap gap-2 mt-3">
            {mockAchievements.map((a) => (
              <div
                key={a.id}
                className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-medium"
              >
                {a.label}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
