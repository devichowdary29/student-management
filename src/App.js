import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {

  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  useEffect(() => {
    console.log("Student list updated");
  }, [students]);

  return (
    <Router>

      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/add">Add Student</Link> | 
        <Link to="/students">Student List</Link>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/add"
          element={<AddStudent addStudent={addStudent} />}
        />

        <Route path="/students"
          element={<StudentList students={students} />}
        />

      </Routes>

    </Router>
  );
}

export default App;