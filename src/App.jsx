import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import StudentRegister from "./pages/StudentRegister";
import StaffRegister from "./pages/StaffRegister";
import StaffDashboard from "./pages/StaffDashboard";
import StaffProfile from "./pages/StaffProfile";
import StaffManageStudents from "./pages/StaffManageStudents";
import StaffAttendanceEntry from "./pages/StaffAttendanceEntry";
import StaffUploadMarks from "./pages/StaffUploadMarks";
import StaffNotification from "./pages/StaffNotifications";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import StudentAttendance from "./pages/StudentAttendance";
import StudentPermission from "./pages/StudentPermission";  
import StudentMarks from "./pages/StudentMarks";
import StudentFees from "./pages/StudentFees";
import StudentNotifications from "./pages/StudentNotifications";

function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-4 right-4 z-50 rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg backdrop-blur transition duration-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    } else {
      setTheme(
        window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      );
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={theme === "dark" ? "dark min-h-screen bg-slate-950 text-slate-100" : "min-h-screen bg-slate-50 text-slate-900"}>
      <BrowserRouter>
        <div className="relative">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <Routes>

          <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/student-register" element={<StudentRegister />} />

        <Route path="/staff-register" element={<StaffRegister />} />

        <Route path="/student-dashboard" element={<StudentDashboard />} />
        
        <Route path="/student-profile" element={<StudentProfile />} />

        <Route path="/student-attendance" element={<StudentAttendance />} />

        <Route path="/student-permission" element={<StudentPermission />} />

        <Route path="/student-marks" element={<StudentMarks />} />

        <Route path="/student-fees" element={<StudentFees />} />

        <Route path="/student-notifications" element={<StudentNotifications />} />

        <Route path="/staff-dashboard" element={<StaffDashboard />} />

        <Route path="/staff-profile" element={<StaffProfile />} />

        <Route path="/staff-manage-students" element={<StaffManageStudents />} />

        <Route path="/staff-attendance-entry" element={<StaffAttendanceEntry />} />

        <Route path="/staff-upload-marks" element={<StaffUploadMarks />} />

        <Route path="/staff-notifications" element={<StaffNotification />} />

      </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;