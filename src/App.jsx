import { useState } from 'react';
import './App.css';
import Home from "./Pages/Home";
import Sleep from "./Pages/Sleep";
import Spray from "./Pages/Spray";
import Lotion from "./Pages/Lotion";
import Login from "./Pages/Login";
import { Route, Routes } from 'react-router-dom';



function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Sleep" element={<Sleep />}/>
        <Route path="/Spray" element={<Spray />} />
        <Route path="/Lotion" element={<Lotion />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;