import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user, token } = useSelector(state => state.auth);

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Dashboard (Protected)</h2>

      <p><strong>User:</strong> {user.email}</p>
      <p><strong>Token:</strong> {token}</p>

      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}
