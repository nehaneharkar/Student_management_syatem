import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
const Register = () => {
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();
    const handleRegister=async(e)=>{
            e.preventDefault();
            try{
                const res=await axios.post("http://localhost:8080/user/register",{name,email,password})
                alert(res.data);
                if(res.data==="Registerd successfully")
                {
                     navigate("/login")
                }
            }
            catch(err)
            {
                console.log(err);
                alert("register failed, Try again");
            }
    }
  return (
    <div className="container mt-4">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
            <div className="mb-3">
             <label  className="form-label">Name</label>
              <input type="text" className="form-control"  placeholder="enter name" value={name} onChange={(e)=>setName(e.target.value)} />
            </div>
            <div className="mb-3">
             <label  className="form-label">Email</label>
              <input type="email" className="form-control"  placeholder="enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
             <label  className="form-label">Password</label>
              <input type="password" className="form-control"  placeholder="enter password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            </div>
            <button className='btn btn-primary'>Register</button>
        </form>
    </div>
  )
}

export default Register
