import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [taskData, setTaskData] = useState({
    title: "",
    inputText: "",
    operation: "uppercase",
  });

  const [tasks, setTasks] = useState([]);

  const [token, setToken] = useState(localStorage.getItem("token"));


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleTaskChange = (e) => {
    setTaskData({
      ...taskData,
      [e.target.name]: e.target.value,
    });
  };

  // ---------------- REGISTER / LOGIN ----------------

  const submitAuth = async () => {
    try {
      const endPoint = isLoggedIn
        ? "/auth/login"
        : "/auth/register";

      const response = await API.post(endPoint, formData);

      // LOGIN
      if (isLoggedIn) {
        localStorage.setItem("token", response.data.token);
        setToken(response.data.token);
      }

      // REGISTER
      else {
        alert("Registered successfully");
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log(error);
      alert("Authentication failed");
    }
  };

  // ---------------- CREATE TASK ----------------

  const createTask = async () => {
    try {
      await API.post("/tasks", taskData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTaskData({
        title: "",
        inputText: "",
        operation: "uppercase",
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- FETCH TASKS ----------------

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(response.data);
    } catch (error) {
      console.log(error);

      // invalid token
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        setToken(null);
      }
    }
  };

  // ---------------- AUTO FETCH ----------------

  useEffect(() => {
    if (!token) return;

    fetchTasks();

    const interval = setInterval(() => {
      fetchTasks();
    }, 3000);

    return () => clearInterval(interval);
  }, [token]);

  // ---------------- LOGOUT ----------------

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  // ================= AUTH UI =================

  if (!token) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>{isLoggedIn ? "Login" : "Register"}</h1>

        {!isLoggedIn && (
          <>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />

            <br />
            <br />
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br />
        <br />

        <button onClick={submitAuth}>
          {isLoggedIn ? "Login" : "Register"}
        </button>

        <br />
        <br />

        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          Switch to {isLoggedIn ? "Register" : "Login"}
        </button>
      </div>
    );
  }

  // ================= TASK UI =================

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Task</h1>

      <button onClick={logout}>Logout</button>

      <br />
      <br />

      <input
        type="text"
        name="title"
        placeholder="Task title"
        value={taskData.title}
        onChange={handleTaskChange}
      />

      <br />
      <br />

      <textarea
        name="inputText"
        placeholder="Input text"
        value={taskData.inputText}
        onChange={handleTaskChange}
      />

      <br />
      <br />

      <select
        name="operation"
        value={taskData.operation}
        onChange={handleTaskChange}
      >
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
        <option value="reverse">Reverse</option>
        <option value="wordcount">Word Count</option>
      </select>

      <br />
      <br />

      <button onClick={createTask}>Create Task</button>

      <hr />

      <h2>Tasks</h2>

      {tasks.map((task) => (
        <div
          key={task._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{task.title}</h3>

          <p>Status: {task.status}</p>

          <p>Operation: {task.operation}</p>

          <p>Result: {task.result}</p>

          <p>Logs: {task.logs}</p>
        </div>
      ))}
    </div>
  );
}

export default App;