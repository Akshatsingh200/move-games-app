import React, { useState } from "react";

function Login() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#1c1c1c",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
          maxWidth: "90%",
          textAlign: "center",
          boxShadow: "0 0 10px rgba(255,0,0,0.5)",
        }}
      >
        <h2 style={{ color: "#e50914", marginBottom: "20px" }}>
          {isSignup ? "Sign Up" : "Login"}
        </h2>

        {/* Signup extra field */}
        {isSignup && (
          <>
            <input type="text" placeholder="Full Name" style={inputStyle} />
          </>
        )}

        <input type="text" placeholder="Username" style={inputStyle} />

        <input type="password" placeholder="Password" style={inputStyle} />

        {/* Main button */}
        <button style={buttonStyle}>{isSignup ? "Sign Up" : "Login"}</button>

        {/* Guest Login */}
        <button
          style={{
            ...buttonStyle,
            background: "#555",
            marginTop: "10px",
          }}
        >
          Login as Guest
        </button>

        {/* Toggle */}
        <p
          style={{ marginTop: "15px", cursor: "pointer", color: "#e50914" }}
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup
            ? "Already have account? Login"
            : "Don't have account? Sign Up"}
        </p>
      </div>
    </div>
  );
}

/* 🔥 reuse styles */
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "5px",
  border: "none",
  outline: "none",
  background: "#333",
  color: "white",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#e50914",
  border: "none",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Login;
