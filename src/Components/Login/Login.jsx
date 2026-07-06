import "./Login.css";
import { useState } from "react";
import { users } from "../../data/users";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function profil() {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      navigate("/profile", { state: {
         username: user.username,
         email: user.email,
        firstName:user.firstName,
        lastName:user.lastName, 
        phone:user.phone, 
        birthDate:user.birthDate, 
        country:user.country, 
        city:user.city
      } });
    } else {
      alert("Incorrect username or password");
    }
  }
 
  return (
    <div className="login-container">
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={profil}>Login</button>

      <p>Don't have an account?</p>

      <button className="secondary">Create account</button>
    </div>
  );
}