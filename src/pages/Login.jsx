import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
	const { login, isAuthenticated } = useAuth();
	const navigate = useNavigate();

	const handleLogin = () => {
		login();
		navigate("/admin");
	};

	if (isAuthenticated) {
		return (
			<div>
				<h2>You are already logged in!</h2>
			</div>
		);
	}

	return (
		<div>
			<h2>Login Page</h2>
			<button onClick={handleLogin}>Log In</button>
		</div>
	);
}
