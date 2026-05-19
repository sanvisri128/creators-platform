import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

function App() {
  return (
    <>
      {/* ================= TOASTER ================= */}

      <Toaster position="top-right" />

      {/* ================= ROUTES ================= */}

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-post" element={<CreatePost />} />

        <Route path="/edit-post/:id" element={<EditPost />} />

      </Routes>
    </>
  );
}

export default App;