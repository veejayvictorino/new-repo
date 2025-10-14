import React, { useState } from "react";
import InputField from "./InputField";
import Button from "./Button";

function LoginForm({ accounts }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Password minimum 8 characters
    if (password.length < 8) {
      setMessage("⚠️ Password must be at least 8 characters long.");
      return;
    }

    // ✅ Match username & password from props array
    const user = accounts.find(
      (acc) => acc.username === username.trim() && acc.password === password
    );

    if (user) {
      setLoggedInUser(user);
      setMessage(`Welcome, ${user.name}! 🎉`);
    } else {
      setLoggedInUser(null);
      setMessage("❌ Invalid username or password.");
    }
  };

  return (
    <div className="login-card">
      <h1 className="title">CoffeeEverywhere Login</h1>
      <p className="subtitle">Please sign in to continue</p>

      {!loggedInUser ? (
        <form onSubmit={handleLogin} className="login-form">
          <InputField
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <div className="password-container">
            <InputField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <Button text="Login" />
          {message && <p className="message">{message}</p>}
        </form>
      ) : (
        <div className="user-info">
          <h2>{loggedInUser.name}</h2>
          <p>@{loggedInUser.username}</p>
          <button className="btn logout" onClick={() => setLoggedInUser(null)}>
            Logout
          </button>
          {message && <p className="message success">{message}</p>}
        </div>
      )}
    </div>
  );
}

export default LoginForm;
