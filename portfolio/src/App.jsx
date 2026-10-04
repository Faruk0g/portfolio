// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Homepage";
import ProjectDetail from "./pages/ProjectDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
    </Routes>
  );
}
