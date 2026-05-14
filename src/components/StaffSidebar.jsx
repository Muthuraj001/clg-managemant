import { NavLink } from "react-router-dom";

export default function StaffSidebar() {
  const menuClass = ({ isActive }) =>
    `block px-4 py-3 rounded-xl font-semibold transition duration-300 ${
      isActive
        ? "bg-white text-blue-950 shadow-lg"
        : "hover:bg-blue-800 text-white"
    }`;

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col bg-blue-950 text-white shadow-2xl z-50">
      
      {/* Logo / Title */}
      <div className="p-6 border-b border-blue-800">
        <h2 className="text-2xl font-bold">👨‍🏫 Staff Panel</h2>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">

        <NavLink
          to="/staff-dashboard"
          className={menuClass}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/staff-profile"
          className={menuClass}
        >
          Profile
        </NavLink>

        <NavLink
          to="/staff-manage-students"
          className={menuClass}
        >
          Manage Students
        </NavLink>

        <NavLink
          to="/staff-attendance-entry"
          className={menuClass}
        >
          Attendance Entry
        </NavLink>

        <NavLink
          to="/staff-upload-marks"
          className={menuClass}
        >
          Upload Marks
        </NavLink>

        <NavLink
          to="/staff-notifications"
          className={menuClass}
        >
          Notifications
        </NavLink>

      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-800">
        <NavLink
          to="/login"
          className="block text-center bg-red-600 hover:bg-red-700 px-4 py-3 rounded-xl font-semibold transition duration-300 shadow-lg"
        >
          Logout
        </NavLink>
      </div>
    </aside>
  );
}