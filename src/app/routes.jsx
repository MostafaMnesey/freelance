import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login"
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<h1>Register</h1>} />
    </Routes>
  );
}

export default AppRoutes;
