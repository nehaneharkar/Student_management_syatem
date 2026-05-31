import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddStudent = () => {
    const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const navigate = useNavigate();
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const newStudent={
      name:name,
      email:email,
      course:course
    }

    try {
       await axios.post('http://localhost:8080/students/addstudent', newStudent);
      navigate('/getallstudents');
      alert("student added successfully");
    }

      catch(error){
        console.error(error);
        alert("failed to add student");
      } 
    console.log(newStudent);
  }
    return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h1 className="page-title">Add Student</h1>
        <p className="text-muted">Create a new student record.</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Course</label>
            <input
              type="text"
              className="form-control"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Course name"
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Save Student
          </button>
          <button className="btn btn-link text-secondary ms-3" type="button" onClick={() => navigate('/')}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
