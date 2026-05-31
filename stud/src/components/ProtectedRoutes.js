import React, { useEffect, useState } from 'react'
import instance from '../axiosConfig';
import { Navigate } from 'react-router-dom';
//ensures that only logged in user can aces ceratin pages like-add student,update student,view students etc 
//auth-null- not checked in 
//auth-true-user is logged in
//auth-false-user is not logged in
const ProtectedRoute = ({children}) => {
    const [auth,setAuth]=useState(null);
    useEffect(()=>{
        instance.get("/user/me")
               .then(res=>{
                if(res.data){
                setAuth(true)
               }
               else{setAuth(false)}}
            )
               .catch(()=>{
                    setAuth(false)
               })
    },[])
    if(auth==null)
        {return <div>checking authentiaction....</div>}

     return auth?children:<Navigate to="/login" />
}

export default ProtectedRoute
