import { NavLink } from "react-router-dom";
import "./Holder.css";
import { useState } from "react";

export default function Holder() {

  const [text, setText ] = useState("");

  function saveText (event){
    setText(event.target.value)
    
  }

  function seachText (){
    console.log({text})
  }

  return (
    <div className="Holder">
      <h1>Victoria Hall</h1>
      
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/Sleep">Sleep</NavLink>
        <NavLink to="/Spray">Spray</NavLink>
        <NavLink to="/Lotion">Lotion</NavLink>
        <NavLink to="/Login">Login</NavLink>
        <input 
          type="text"
          value={text}
          onChange={saveText}>
          </input>

        <button onCkick = { seachText }>Search</button>
      </nav>
    </div>
  );
}