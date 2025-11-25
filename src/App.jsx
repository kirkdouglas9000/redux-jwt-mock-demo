import { useSelector } from "react-redux";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";

export default function App() {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Redux + JWT Mock Demo</h1>
      {isLoggedIn ? <Dashboard /> : <LoginPage />}
    </div>
  );
}
