import { NavLink } from "react-router-dom";

export default function StudentSidebar() {
  const menuClass = ({ isActive }) =>
    `block px-4 py-3 rounded-xl font-semibold transition duration-300 ${
      isActive
        ? "bg-white text-blue-950 shadow-lg translate-x-2"
        : "hover:bg-blue-800 text-white"
    }`;

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col bg-blue-950 text-white shadow-2xl z-50">
      
      {/* Logo / Title */}
      <div className="p-6 border-b border-blue-800">
        <h2 className="text-2xl font-bold">🎓 Student Panel</h2>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">

        <NavLink
          to="/student-dashboard"
          className={menuClass}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/student-profile"
          className={menuClass}
        >
          Profile
        </NavLink>

        <NavLink to="/student-attendance" className={menuClass}>
          Attendance
        </NavLink>

        <NavLink to="/student-permission" className={menuClass}>
          Permission
        </NavLink>

        <NavLink to="/student-marks" className={menuClass}>
          Marks
        </NavLink>

        <NavLink to="/student-fees" className={menuClass}>
          Fees
        </NavLink>

        <NavLink to="/student-notifications" className={menuClass}>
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