import React from 'react';
import { Link } from 'react-router-dom';
import { useState,useEffect } from 'react';
import { useNavigate,useLocation } from 'react-router-dom';
import instance from '../axiosConfig';

const Navbar = () => {
    const [user,setUser]=useState(null);
  const navigate=useNavigate();
  const location=useLocation();
  useEffect(()=>{
    //get("http://localhost:8080/user/me")
          instance.get("/user/me")
         .then((res)=>{
          setUser(res.data)
         })
         .catch(()=>setUser(null));
  },[location])
  console.log(user);
  const logout=async()=>{
    try{
      // await axios.post("http://localhost:8080/user/logout")
      await instance.post("user/logout")
      setUser(null);
      navigate("/login")
    }
    catch(err)
    {console.log(err);alert("logout failed")}
  }
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand" href="/">Student Management System</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    {
                    user?
                    (
                    <>
                    <Link to="/addstudent">Add Student</Link>
                    <Link to="/getallstudents" className="ms-4">View Students</Link>
                    <button onClick={logout}>Logout</button>
                    </>
                    )
                    :
                    (
                    <>
                    <Link to="/register" className="ms-4">Register</Link>
                    <Link to="/login" className="ms-4">Login</Link>
                    </>
                    )
                    }
                </div>
            </div>
        </nav>
    </div>  

    );
}

export default Navbar;
