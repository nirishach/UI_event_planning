
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./Context/AuthContext";

function App() {
  const { user, login } = useAuth();
  return user ? <Dashboard /> : <Login onLogin={login} />;
}

export default App;
