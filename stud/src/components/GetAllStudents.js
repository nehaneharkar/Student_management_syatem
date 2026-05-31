import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const GetAllStudents = () => {

    const [students, setStudents] = useState([]);

    useEffect(() => {
        loadStudents();
    }, []);

    // Load students
    const loadStudents = async () => {

        try {

            const res = await axios.get(
                'http://localhost:8080/students/getallstudents'
            );

            setStudents(res.data);

        } catch (error) {

            console.error(error);
            alert("Failed to load students");

        }
    };

    // Delete student
    const handleDelete = async (id) => {

        try {

            await axios.delete(
                `http://localhost:8080/students/deletestudent/${id}`
            );

            alert("Student Deleted Successfully");

            // Reload students after delete
            loadStudents();

        } catch (error) {

            console.log(error);

        }
    };

    return (
        <div>

            <div className="d-flex flex-column justify-content-center align-items-center">
                <div className='text-center'>
                    <h1 className="page-title">All Students</h1>

                    <p className="text-muted ml-5">
                        Manage student records from this page.
                    </p>
                </div>

                <Link to="/addstudent" className="btn btn-success">
                    Add Student
                </Link>

            </div>

            {students.length === 0 ? (

                <div className="alert alert-info">
                    No students found.
                </div>

            ) : (

                <div className="table-responsive shadow-sm rounded bg-white">

                    <table className="table table-hover mb-0">

                        <thead className="table-light">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th className="text-end">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {students.map((student) => (

                                <tr key={student.id}>

                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.course}</td>

                                    <td className="text-end table-actions">

                                        <Link
                                            className="btn btn-sm btn-outline-primary me-2"
                                            to={`/students/updatestudent/${student.id}`}
                                        >
                                            Update
                                        </Link>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() =>{
                                                if(window.confirm("Are you sure?")) { // डिलीट से पहले कन्फर्मेशन लें
                                                 handleDelete(student.id);
                                                }
                                            } 
                                        }>
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
};

export default GetAllStudents;