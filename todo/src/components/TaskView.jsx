import { useState, useEffect } from "react";
import TaskCard from "./TaskCard";
import "../styles/TaskView.css";

import clouds from '../assets/moumoon.jpg';
import leaf from '../assets/leaf.jpg';
import smiley from '../assets/smiley.jpg';
import light from '../assets/light.jpg';

function TaskView({ selectedCategory }) {
  const username = localStorage.getItem("loggedInUser");

  // Backgrounds
  const pageBackgrounds = {
    "All Tasks": { backgroundImage: `url(${clouds})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" },
    "Completed": { backgroundImage: `url(${leaf})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" },
    "Pending": { backgroundImage: `url(${smiley})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" },
    "Deleted": { backgroundImage: `url(${light})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" },
  };

  // STATES
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(`tasks_${username}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [mode, setMode] = useState("Easy");
  const [type, setType] = useState("Study");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [reminder, setReminder] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  // Load tasks when user changes
  useEffect(() => {
    const saved = localStorage.getItem(`tasks_${username}`);
    if (saved) setTasks(JSON.parse(saved));
  }, [username]);

  // Prevent past time
  const isPastTime = () => {
    if (!date || !time) return false;
    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    return selectedDateTime < now;
  };

  // ADD TASK
  const addTask = () => {
    if (!input.trim()) return;

    if (isPastTime()) {
      setModalMessage("You cannot add a task in the past.");
      setShowModal(true);
      return;
    }

    const newTask = {
      text: input,
      completed: false,
      deleted: false,
      mode,
      type,
      time,
      date,
      reminder,
    };

    const updated = [...tasks, newTask];
    setTasks(updated);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(updated));

    setInput("");
    setTime("");
    setDate("");
    setReminder(false);
  };

  // TOGGLE COMPLETE
  const toggleCompletion = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;

    setTasks(updated);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(updated));
  };

  // DELETE TASK
  const deleteTask = (index) => {
    const updated = [...tasks];
    updated[index].deleted = true;

    setTasks(updated);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(updated));
  };

  // SORT & FILTER TASKS
  const sortedTasks = [...tasks].sort((a, b) => {
    if (!a.time || !b.time) return 0;
    return a.time.localeCompare(b.time);
  });

  const filteredTasks = sortedTasks.filter((t) => {
    if (selectedCategory === "All Tasks") return !t.deleted;
    if (selectedCategory === "Completed") return t.completed && !t.deleted;
    if (selectedCategory === "Pending") return !t.completed && !t.deleted;
    if (selectedCategory === "Deleted") return t.deleted;

    if (["Easy", "Moderate", "Tough"].includes(selectedCategory))
      return t.mode === selectedCategory && !t.deleted;

    if (["Study", "Gym", "Business", "Family", "Shopping"].includes(selectedCategory))
      return t.type === selectedCategory && !t.deleted;

    return false;
  });

  return (
    <div className="task-view" style={pageBackgrounds[selectedCategory]}>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <p>{modalMessage}</p>
            <button onClick={() => setShowModal(false)}>OK</button>
          </div>
        </div>
      )}

      <h1>{selectedCategory}</h1>

      {selectedCategory === "All Tasks" && (
        <div className="add-task-box">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add a task" />

          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />

          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
          />

          <label style={{ marginLeft: "10px" }}>
            <input type="checkbox" checked={reminder} onChange={() => setReminder(!reminder)} />
            Reminder
          </label>

          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option>Easy</option>
            <option>Moderate</option>
            <option>Tough</option>
          </select>

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Study</option>
            <option>Gym</option>
            <option>Business</option>
            <option>Family</option>
            <option>Shopping</option>
            <option>Healthcare</option>
            <option>Skincare</option>
            <option>Work</option>
            <option>Personal</option>
            <option>Travel</option>
            <option>Finance</option>
            <option>Cleaning</option>
            <option>Reminders</option>
            <option>Event</option>
            <option>Projects</option>
            <option>Urgent</option>
          </select>

          <button onClick={addTask}>Add</button>
        </div>
      )}

      <div className="task-list">
        {filteredTasks.map((task, index) => (
          <TaskCard
            key={index}
            task={task}
            index={index}
            toggleCompletion={toggleCompletion}
            deleteTask={deleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskView;
