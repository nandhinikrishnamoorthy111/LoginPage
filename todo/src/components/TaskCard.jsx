import React from "react";
import "../styles/TaskCard.css";


function TaskCard({ task, index, toggleCompletion, deleteTask }) {
return (
<div className="task-card"
style={{
    borderLeft: task.date && task.date < new Date().toISOString().split("T")[0]
      ? "5px solid red"
      : "5px solid transparent"
  }}
>
<input
type="checkbox"
checked={task.completed}
onChange={() => toggleCompletion(index)}
/>


<div className="task-info">
<p className={task.completed ? "completed" : ""}>{task.text}</p>
{task.time && <span className="tag time">{task.time}</span>}
<span className="tag mode">{task.mode}</span>
<span className="tag type">{task.type}</span>
</div>


{!task.deleted && (
<button className="delete-btn" onClick={() => deleteTask(index)}>
✖
</button>
)}
</div>
);
}


export default TaskCard;