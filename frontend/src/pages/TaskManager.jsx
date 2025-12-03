import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {setTasks} from "../slices/taskSlice"; // <-- adjust path
import  {createTaskAPI,deleteTaskAPI,updateTaskAPI}  from "../services/operations/taskAPI";
import DateSlider from '../components/core/TaskManager/dateSlider'
import { getDailyActivity } from "../services/operations/dailyActivityAPI";
import { convertToLocalInputFormat } from "../utils/dateFormatter";
import { getLocalDateString } from "../utils/localDateString";
import { FaRegEdit,FaPause,FaHourglassStart } from "react-icons/fa";
import { MdEditCalendar,MdDelete  } from "react-icons/md";



const statusOptions = [
  { value: "scheduled", label: "Scheduled" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "missed", label: "Missed" }
];

const TaskManager=()=> {
  const dispatch = useDispatch();
  const { tasks, loading, error, success } = useSelector((state) => state.tasks);

  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);
  const {token} = useSelector((state)=>state.auth);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    scheduledStart: "",
    scheduledEnd: "",
    status: "scheduled",
    productivityScore: 5
  });

  useEffect(() => {
    fetchTasks();   // ❗ CALL THE FUNCTION, DO NOT DISPATCH IT
  }, [selectedDate]);


  function formatDateLocal(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }


  const fetchTasks=async ()=>{
    try {
      const dateString = formatDateLocal(selectedDate);
      const body={
        dateString
      }
      const data=await getDailyActivity(token,body);


      if(data){
        dispatch(setTasks(data));
      }

      // console.log(tasks);
    }catch (err) {
      console.error("Error fetching product:", err);
    }finally {
      // setLoading(false);
    }
  }

  // console.log(selectedDate); // 05-12-2025

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openForm = (task = null) => {
    setEditTask(task);
    if (task) {
      setForm({
        title: task.title,
        description: task.description,
        category: task.category || "",
        scheduledStart: convertToLocalInputFormat(task.scheduledStart) || "" ,
        scheduledEnd: convertToLocalInputFormat(task.scheduledEnd) || "" ,
        status: task.status,
        productivityScore: task.productivityScore || 5
      });
    } else {
      setForm({
        title: "",
        description: "",
        category: "",
        scheduledStart: "",
        scheduledEnd: "",
        status: "scheduled",
        productivityScore: 5
      });
    }
    setShowForm(true);
  };

  const closeForm = () => {
    setEditTask(null);
    setShowForm(false);
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (editTask) {
  //     dispatch(updateTask({ id: editTask._id, data: form }));
  //   } else {
  //     console.log(form);
  //     dispatch(addTask(form));
  //   }
  //   closeForm();
  // };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const dateString = form.scheduledStart.split("T")[0];


    try {
      if (editTask) {
        // UPDATE TASK API CALL
        await updateTaskAPI(token, editTask._id, {
          ...form,
          date: dateString
        });

      } else {
        // CREATE TASK API CALL
        console.log(form);
        const data =await createTaskAPI(token, {
          ...form,
          date: dateString
        });
        // console.log(data);
        // if(data){
        //   dispatch(setTasks(data));
        // }
        console.log(data);

      }

      // REFRESH TASKS FOR THAT DAY
      await fetchTasks(selectedDate);

      closeForm();
    } catch (err) {
      console.log("Error saving task:", err);
    }
  };


  const handleDelete = async (id) => {
    // dispatch(removeTask(id));
    const data=await deleteTaskAPI(token,id);
    console.log(data);
    if(data){
      dispatch(setTasks(data));
    }
    setDeleteTaskId(null);
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6">

    <DateSlider
      selectedDate={selectedDate}
      onDateChange={setSelectedDate}
    />

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-primary text-brown-500">Task Manager</h1>
        <button
          onClick={() => openForm()}
          className="bg-cream-100 text-black px-4 py-2 rounded-lg shadow hover:bg-primary-dark"
        >
          + Add Task
        </button>
      </div>



      {loading ? (
        <div className="text-center py-10">Loading tasks...</div>
      ) : (
        <div className="overflow-x-auto bg-cream-100 shadow rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead className="bg-primary text-black">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Description</th>
                <th className="p-3">Category</th>
                <th className="p-3">Scheduled</th>
                <th className="px-4">Status</th>
                <th className="p-3">Productivity</th>
                <th className="px-6  ">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center p-4">
                    No tasks found
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task._id} className="border-b hover:bg-cream-200">
                    <td className="p-3">{task.title}</td>
                    <td className="p-3">{task.description}</td>
                    <td className="p-3">{task.category}</td>
                    <td className="p-3 text-sm">
                      {task.scheduledStart && new Date(task.scheduledStart).toLocaleString()}
                      <br />
                      {task.scheduledEnd && new Date(task.scheduledEnd).toLocaleString()}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-2 rounded-full text-white text-sm ${
                          task.status === "completed"
                            ? "bg-green-500"
                            : task.status === "in-progress"
                            ? "bg-blue-500"
                            : task.status === "missed"
                            ? "bg-red-500"
                            : "bg-gray-500"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td className="p-3">{task.productivityScore ?? "-"}/10</td>
                    <td className="p-3 space-x-2">
                      <button
                        onClick={() => openForm(task)}
                        className="text-red-600 hover:bg-cream-400 hover:rounded-full px-2 py-2 transition-all duration-200 text-sm"
                      >
                        <MdEditCalendar  fontSize={25}/>

                      </button>
                      <button
                        onClick={() => setDeleteTaskId(task._id)}
                        className="text-red-600 hover:bg-cream-400 hover:rounded-full px-2 py-2 transition-all duration-200 text-sm"
                      >
                        <MdDelete fontSize={25}/>
                      </button>
                      {task.status === "scheduled" && (
                        <button
                          // onClick={() => dispatch(startTask(task._id))}
                          className="text-black hover:bg-cream-400 hover:rounded-full px-2 py-2 transition-all duration-200 text-sm"
                        >
                          <FaHourglassStart fontSize={25}/>
                        </button>
                      )}
                      {task.status === "in-progress" && (
                        <button
                          // onClick={() => dispatch(stopTask(task._id))}
                          className="text-green-600 hover:underline text-sm"
                        >
                          Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6">
            <h2 className="text-xl font-semibold text-primary mb-4">
              {editTask ? "Edit Task" : "Add Task"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
              ></textarea>
              <input
                type="text"
                name="category"
                placeholder="Category"
                value={form.category}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
              />
              <input
                type="datetime-local"
                name="scheduledStart"
                value={form.scheduledStart}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
                required
              />
              <input
                type="datetime-local"
                name="scheduledEnd"
                value={form.scheduledEnd}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
                required
              />
              <select
                name="status"
                value={form.status}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <input
                type="number"
                name="productivityScore"
                min="1"
                max="10"
                value={form.productivityScore}
                onChange={handleFormChange}
                className="w-full p-2 border rounded-lg"
              />
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2 rounded bg-cream-200 hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-cream-200 text-black hover:bg-primary-dark"
                >
                  {editTask ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTaskId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full">
            <p className="text-lg mb-4">Are you sure you want to delete this task?</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTaskId(null)}
                className="px-4 py-2 rounded bg-cream-200 hover:bg-cream-300"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteTaskId)}
                className="px-4 py-2 rounded bg-cream-200 text-black hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alerts */}
      {(error || success) && (
        <div className="fixed bottom-4 right-4 bg-white border shadow-lg px-4 py-2 rounded">
          <p className={`text-sm ${error ? "text-red-600" : "text-green-600"}`}>
            {error || success}
          </p>
          <button
            // onClick={() => dispatch(clearMessages())}
            className="text-xs text-gray-500 mt-1"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}


export default TaskManager;