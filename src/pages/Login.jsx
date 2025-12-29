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
    onLogin({ email });
  };

  return (
    <div style={styles.bg}>
      <div style={styles.box}>
        <h2 style={{ fontStyle: "italic" }}>Nirisha's Events </h2>
        <h3>Enter Mail Id</h3>
        <input
          placeholder="Please Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}<br></br>
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

const styles = {
  bg: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #1e90ff 0%, #a1c4fd 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    width: "320px",
    padding: "32px 24px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 24px rgba(30,144,255,0.15)",
    textAlign: "center",
  },
};

export default Login;
