import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks)); 
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks)); 
  }, [tasks]);
  const addTask = () => {
    if (input.trim() === "") return; 
    const newTask = { id: Date.now(), title: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput(""); 
  };
return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>My Tasks</h2>

      {/* Input + Button */}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add Task</button>

      {/* Task List */}
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;