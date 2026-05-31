import logo from './logo.svg';
import './App.css';
import AddStudent from './components/AddStudent';
import UpdateStudent from './components/UpdateStudent';
import Login from './components/Login';
import Register from './components/Register';
import Navbar from './components/Navbar';
import { Routes,Route } from 'react-router-dom';
import GetAllStudents from './components/GetAllStudents';
import ProtectedRoute from './components/ProtectedRoutes';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Routes>
        <Route path="/" element={<h1 style={{ textAlign: 'center', marginTop: '50px' }}>Welcome to Student Management System</h1>}/>
        <Route path="/addstudent" element={<ProtectedRoute><AddStudent/></ProtectedRoute>}/>
        <Route path="/getallstudents" element={<ProtectedRoute><GetAllStudents/></ProtectedRoute>}/>
       <Route path="/students/updatestudent/:id"element={<UpdateStudent />}/>
        <Route path='/register' element={<Register/> } />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </div>
  );
}

export default App;
