import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const UpdateStudent = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [course, setCourse] = useState('');

    const navigate = useNavigate();

    // Get student id from URL
    const { id } = useParams();

    const handleSubmit = async (e) => {

        e.preventDefault();

        const updatedStudent = {
            name,
            email,
            course
        };

        try {

            await axios.put(`http://localhost:8080/students/updatestudent/${id}`, updatedStudent);

            alert("Student updated successfully");

            navigate('/getallstudents');

        } catch(error) {

            console.error(error);

            alert("Failed to update student");

        }
    };

    return (

        <div className="card shadow-sm">

            <div className="card-body">

                <h1 className="page-title">
                    Update Student
                </h1>

                <p className="text-muted">
                    Update student information.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Name
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full name"
                            autoFocus
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email address"
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Course
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            placeholder="Course name"
                        />

                    </div>

                    <button
                        className="btn btn-primary"
                        type="submit"
                    >
                        Save Changes
                    </button>

                    <button
                        className="btn btn-link text-secondary ms-3"
                        type="button"
                        onClick={() => navigate('/addstudent')}
                    >
                        Cancel
                    </button>

                </form>

            </div>

        </div>
    );
};

export default UpdateStudent;