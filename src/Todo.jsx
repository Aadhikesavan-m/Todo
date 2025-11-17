import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./todo.css";

function Todo({ users }) {
  const lastUser = users.length > 0 ? users[users.length - 1] : null;
  const icon = lastUser ? lastUser.username.charAt(0).toUpperCase() : "👤";

  const [task, setTask] = useState("");
  const [event, setEvent] = useState([]);

  const date = new Date();

  function add() {
    if (task.trim() === "") return alert("Task is Empty");

    setEvent([...event, { name: task, status: false }]);
    setTask("");
  }

  function toggleStatus(index) {
    const updated = [...event];
    updated[index].status = !updated[index].status;
    setEvent(updated);
  }

  function taskDelete(index) {
    setEvent(event.filter((_, i) => i !== index));
  }

  return (
    <>
      <header>
        TODO LIST
        <div className="userIcon">
          <span className="avatar">{icon}</span>
          <span className="logout">
            <Link to="/">Log Out</Link>
          </span>
        </div>
      </header>

      <main>
        <div className="todo-container">
          <div className="add-section">
            <input
              type="text"
              placeholder="Enter your Task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button className="addTask" onClick={add}>
              Add
            </button>
          </div>

          <ul>
            {event.map((t, index) => (
              <li key={index} className={t.status ? "completedTask" : ""}>
                <h1 className="taskName">{t.name}</h1>

                <div className="task-buttons">
                  <button
                    className={`status ${
                      t.status ? "completed" : "inprogress"
                    }`}
                    onClick={() => toggleStatus(index)}
                  >
                    {t.status ? "Completed" : "In Progress"}
                  </button>

                  <button
                    className="deletetask"
                    onClick={() => taskDelete(index)}
                  >
                    🗑️
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer>
        <p>Copyrights @ {date.getFullYear()}</p> 
      </footer>
    </>
  );
}

export default Todo;
