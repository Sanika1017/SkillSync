import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MySkills from "./pages/Myskills";
import MyProjects from "./pages/MyProjects";
import FindTeammates from "./pages/FindTeammates";
import Messages from "./pages/Messages";
import Login from "./pages/Login"; // Your login page

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/skills"
          element={token ? <MySkills /> : <Navigate to="/login" />}
        />
        <Route
          path="/projects"
          element={token ? <MyProjects /> : <Navigate to="/login" />}
        />
        <Route
          path="/find-teammates"
          element={token ? <FindTeammates /> : <Navigate to="/login" />}
        />
        <Route
          path="/messages"
          element={token ? <Messages /> : <Navigate to="/login" />}
        />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
