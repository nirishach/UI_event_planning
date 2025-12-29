import { useState } from "react";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      setError("Enter valid email");
      return;
    }

    onLogin(email);
  };

  return (
    <div style={styles.box}>
      <h2>Event Planner Login</h2>
      <input
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

const styles = {
  box: {
    width: "300px",
    margin: "120px auto",
    textAlign: "center",
  },
};

export default Login;
