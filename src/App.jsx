import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import Admin from "./pages/Admin";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default function App() {
  return (
    <>
      <AuthProvider>
        <NavBar />

        <Routes>
          <Route path="/" element={<Navigate to="/blog" />} />

          <Route path="/blog" element={<BlogIndex />} />

          <Route path="/blog/:slug" element={<BlogPost />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </>
  );
}
