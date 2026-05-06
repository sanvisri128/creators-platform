import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Routes, Route } from "react-router-dom";

// import your actual pages here
// example:
import Home from "./pages/Home";
import Login from "./pages/Login";
// import other pages if you have

function App() {
  return (
    <>
      {/* ✅ Toast container (add this line only) */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* ✅ Keep your existing routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        {/* add your other routes here */}
      </Routes>
    </>
  );
}

export default App;