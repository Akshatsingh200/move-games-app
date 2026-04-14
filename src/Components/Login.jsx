import React from "react";

function Login() {
  return (
    <div style={{ padding: "50px", color: "white" }}>
      <h2>Login Page</h2>
      <input type="text" placeholder="Username" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />
      <button>Login</button>
    </div>
  );
}

export default Login;
