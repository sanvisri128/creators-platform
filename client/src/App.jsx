import { Routes, Route } from "react-router-dom";

import CreatePost from "./pages/CreatePost";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      {/* Create Post Page */}
      <Route path="/" element={<CreatePost />} />

      {/* Dashboard Page */}
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;