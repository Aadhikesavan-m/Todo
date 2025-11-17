import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Todo from "./Todo.jsx"
import "./App.css";
import { useState } from "react";

function ForgotPassword() {
  return (
    <>
      <div>
        <h2 style={{border:"2px solid grey", padding:"40px"}}>Sorry! You can't update your Password right Now☹️</h2>
        <Link to={"/"}>Do you wanna return to Login Page</Link>
        
      </div>
    </>
  );
}

function App() {
  const [users, setUsers] = useState([]);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login users={users} />} />
          <Route
            path="/register"
            element={<Register users={users} setUsers={setUsers} />}
          />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/todo" element={<Todo users={users}/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
