import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";


import Register from "./pages/Register";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/register" element={<Register />} />
         <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
