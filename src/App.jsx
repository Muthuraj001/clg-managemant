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


function App() {
  return (
    <BrowserRouter>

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

    </BrowserRouter>
  );
}

export default App;