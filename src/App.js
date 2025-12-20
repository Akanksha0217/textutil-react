
import './App.css';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import About from './Components/About';
import Login from './Components/Login';
import { useState } from 'react';
import Alter from './Components/Alter';
// import {
//   BrowserRouter as Router,
//   Switch,
//   Route,
//   Link
// } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from './Components/SignUp';


function App() {
  // const [mode,setMode]= useState('light');
  const [alter,setalter] =useState(null)
  // const toggleMode= ()=>{
  //   if(mode ==='light'){
  //     setMode('dark')
  //   }
  //   else{
  //     setMode('light')
  //   }
  // }

let showAlter =(message,type)=>{
  setalter({
    meg:message,
    type:type
  })
  setTimeout(()=>{
   setalter(null) 
  },1500)

}

  return (
    <>
    <Router>
   <Navbar title="TextUtils" />
   <Alter alter={alter}/>
   <div className="container my-3">
    
    
   <Routes>
          
           <Route path="/about" element={<About />} />
          
          <Route path="/"
           element={ <TextForm showAlter={showAlter} heading="Enter the text to analyze :"/>}/>
           <Route path="/Login" element={<Login />} />
           <Route path="/signUp" element={<SignUp/>}/>
          
    </Routes>


   </div>
   </Router>

    </>

  );
}

export default App;
