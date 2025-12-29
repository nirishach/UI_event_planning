

import { useAuth } from "../Context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <div style={styles.nav}>
      <h2>Event Planning Dashboard</h2>
      {user && (
        <div style={styles.userBox}>
          <span style={styles.email}>{user.email || user}</span>
          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};


const styles = {
  nav: {
    padding: "15px",
    background: "#1e90ff",
    color: "#fff",
    textAlign: "center",
    position: "relative",
  },
  userBox: {
    position: "absolute",
    right: 20,
    top: 15,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  email: {
    color: "#fff",
    fontWeight: "bold",
    background: "#1e90ff",
    padding: "4px 8px",
    borderRadius: "4px",
    border: "1px solid #fff",
  },
  logoutBtn: {
    padding: "6px 16px",
    background: "#fff",
    color: "#1e90ff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Navbar;
