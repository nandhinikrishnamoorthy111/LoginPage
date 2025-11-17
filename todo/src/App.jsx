import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import TaskView from "./components/TaskView";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function MainLayout() {
  const [selectedCategory, setSelectedCategory] = useState("All Tasks");
  const [loggedInUser, setLoggedInUser] = useState(localStorage.getItem("loggedInUser"));
  const navigate = useNavigate();

  useEffect(() => {
    // if user logs out elsewhere, keep state in sync
    const onStorage = () => setLoggedInUser(localStorage.getItem("loggedInUser"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/login");
  };

  if (!loggedInUser) {
    // redirect to login page if not logged in
    navigate("/login");
    return null;
  }

  return (
    <div style={{ display: "flex" }}>
      <Sidebar active={selectedCategory} onSelect={setSelectedCategory} />

      <div style={{ marginLeft: 220, flex: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar username={loggedInUser} onLogout={handleLogout} />
        <div style={{ padding: 24 }}>
          <TaskView selectedCategory={selectedCategory} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={(user) => { localStorage.setItem("loggedInUser", user); window.location.href = "/"; }} />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </BrowserRouter>
  );
}