import React from "react";
import "./index.css";
import LoginForm from "./components/LoginForm";

function App() {
  const accounts = [
    {
      id: 1,
      name: "Veejay Victorino",
      username: "vj",
      password: "12345678",
    },
    {
      id: 2,
      name: "Lebron James",
      username: "lbj",
      password: "lbj123456",
    },
  ];

  return (
    <div className="main-app">
      <LoginForm accounts={accounts} />
    </div>
  );
}

export default App;
