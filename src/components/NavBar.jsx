import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
	const { isAuthenticated, logout } = useAuth();

	return (
		<nav>
			<Link to="./Blog">Blog</Link>

			{isAuthenticated ? (
				<>
					<Link to="./Admin">Admin</Link>
					<button onClick={logout}>Log Out</button>
				</>
			) : (
				<Link to="./Login">Log in</Link>
			)}
		</nav>
	);
}
