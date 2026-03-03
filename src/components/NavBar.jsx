import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { isAuthenticated, logout } = useAuth();

  const navStyle = {
    padding: "10px",
    borderBottom: "2px solid yellow",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "5px",
    fontSize: "1rem",
  };

  return (
    <nav style={navStyle}>
      <Link to="./Blog">Blog |</Link>

      {isAuthenticated ? (
        <>
          <Link to="./Admin"> Admin</Link>
          <button style={buttonStyle} onClick={logout}>
            Log Out
          </button>
        </>
      ) : (
        <Link to="./Login"> Login</Link>
      )}
    </nav>
  );
}
