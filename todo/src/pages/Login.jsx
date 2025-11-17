import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/Login.css'
export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    // Save user in localStorage under the key our app expects
    localStorage.setItem("loggedInUser", username);

    if (onLogin) onLogin(username);
    navigate("/"); // navigate to root (App will now render main layout)
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ display: "block", margin: "8px 0", padding: 8 }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", margin: "8px 0", padding: 8 }}
      />

      <button onClick={handleLogin} style={{ padding: "8px 16px", marginTop: 8 }}>
        Login
      </button>
    </div>
  );
}