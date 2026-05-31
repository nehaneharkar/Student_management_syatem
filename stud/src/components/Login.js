
import React,{ useState } from 'react'
import { useNavigate } from 'react-router-dom';
import instance from '../axiosConfig';

const Login = () => {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();
    const handleLogin=async(e)=>{
            e.preventDefault();
            try{
                const res=await instance.post("/user/login",{email,password})
                alert(res.data);
                if(res.data==="Login successfully")
                {
                    navigate("/");
                }
            }
            catch(err)
            {
                console.log(err);
                alert("login failed, Try again");
            }
    }
  return (
    <div className="container mt-4">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
            
            <div className="mb-3">
             <label  className="form-label">Email</label>
              <input type="email" className="form-control"  placeholder="enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
             <label  className="form-label">Password</label>
              <input type="password" className="form-control"  placeholder="enter password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            </div>
            <button className='btn btn-primary'>Login</button>
        </form>
    </div>
  )
  
}

export default Login
