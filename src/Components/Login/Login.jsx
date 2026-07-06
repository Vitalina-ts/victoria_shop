import "./Login.css";

export default function Login() {
  return (
    <div className="login-container">
      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
      <button>Login</button>
      <p>Didn't have account?</p>
      <button className="secondary">Create account</button>
    </div>
  );
}