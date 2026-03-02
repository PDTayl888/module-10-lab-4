import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import BlogIndex from "./pages/BlogIndex";

export default function App() {
  return (
    <>
      <AuthProvider>
        <NavBar />

        <Routes>
          <Route path="/" element={<Navigate to="/BlogPost" />} />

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
