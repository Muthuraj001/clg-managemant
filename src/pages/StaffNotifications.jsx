import { useState } from "react";
import StaffSidebar from "../components/StaffSidebar";

export default function StaffNotifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Internal Exam Schedule",
      message: "Internal exams will start from next Monday.",
      audience: "Students",
      department: "Computer Science",
      year: "1st Year",
      priority: "High",
      date: "2026-05-14",
    },
    {
      id: 2,
      title: "Staff Meeting",
      message: "Department meeting at 3 PM in seminar hall.",
      audience: "Staff",
      department: "Information Technology",
      year: "All",
      priority: "Medium",
      date: "2026-05-15",
    },
  ]);

  const [form, setForm] = useState({
    title: "",
    message: "",
    audience: "",
    department: "",
    year: "",
    priority: "",
    date: "",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const resetForm = () => {
    setForm({
      title: "",
      message: "",
      audience: "",
      department: "",
      year: "",
      priority: "",
      date: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.message ||
      !form.audience ||
      !form.department ||
      !form.year ||
      !form.priority ||
      !form.date
    ) {
      alert("All fields are mandatory");
      return;
    }

    if (editId) {
      setNotifications(
        notifications.map((item) =>
          item.id === editId ? { ...item, ...form } : item
        )
      );

      alert("Notification updated successfully");
      setEditId(null);
    } else {
      const newNotification = {
        id: Date.now(),
        ...form,
      };

      setNotifications([...notifications, newNotification]);
      alert("Notification created successfully");
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      title: item.title,
      message: item.message,
      audience: item.audience,
      department: item.department,
      year: item.year,
      priority: item.priority,
      date: item.date,
    });

    setEditId(item.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notification?"
    );

    if (confirmDelete) {
      setNotifications(notifications.filter((item) => item.id !== id));
      alert("Notification deleted successfully");
    }
  };

  const filteredNotifications = notifications.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase()) ||
      item.audience.toLowerCase().includes(search.toLowerCase()) ||
      item.department.toLowerCase().includes(search.toLowerCase()) ||
      item.priority.toLowerCase().includes(search.toLowerCase())
    );
  });

  const highPriorityCount = notifications.filter(
    (item) => item.priority === "High"
  ).length;

  const studentNoticeCount = notifications.filter(
    (item) => item.audience === "Students"
  ).length;

  const staffNoticeCount = notifications.filter(
    (item) => item.audience === "Staff"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StaffSidebar />

      <div className="md:ml-64 min-h-screen p-6">

        {/* Header */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl p-6 mb-6 border border-white animate-fadeIn">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
            Staff Notifications
          </h1>
          <p className="text-gray-500 mt-2">
            Create and manage announcements for students and staff
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp">
            <p className="text-gray-500 font-semibold">Total Notices</p>
            <h2 className="text-4xl font-bold text-blue-950 mt-2">
              {notifications.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp delay-100">
            <p className="text-gray-500 font-semibold">Student Notices</p>
            <h2 className="text-4xl font-bold text-green-700 mt-2">
              {studentNoticeCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp delay-200">
            <p className="text-gray-500 font-semibold">Staff Notices</p>
            <h2 className="text-4xl font-bold text-purple-700 mt-2">
              {staffNoticeCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp delay-300">
            <p className="text-gray-500 font-semibold">High Priority</p>
            <h2 className="text-4xl font-bold text-red-700 mt-2">
              {highPriorityCount}
            </h2>
          </div>

        </div>

        {/* Notification Form */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 animate-fadeIn">
          <h2 className="text-2xl font-bold text-blue-950 mb-5">
            {editId ? "Edit Notification" : "Create Notification"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

              <input
                type="text"
                placeholder="Notification Title"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              <select
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.audience}
                onChange={(e) =>
                  setForm({ ...form, audience: e.target.value })
                }
              >
                <option value="">Select Audience</option>
                <option value="Students">Students</option>
                <option value="Staff">Staff</option>
                <option value="All">All</option>
              </select>

              <select
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
              >
                <option value="">Select Department</option>
                <option value="All">All</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>

              <select
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.year}
                onChange={(e) =>
                  setForm({ ...form, year: e.target.value })
                }
              >
                <option value="">Select Year</option>
                <option value="All">All</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="Final Year">Final Year</option>
              </select>

              <select
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
              >
                <option value="">Select Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <input
                type="date"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />

              <textarea
                placeholder="Notification Message"
                className="md:col-span-2 xl:col-span-3 p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 min-h-28"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
              />

            </div>

            <div className="flex flex-col md:flex-row gap-4 mt-5">
              <button
                type="submit"
                className={`px-6 py-3 rounded-xl text-white font-semibold shadow-lg transition duration-300 hover:scale-105 ${
                  editId
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "bg-blue-950 hover:bg-blue-900"
                }`}
              >
                {editId ? "Update Notification" : "Create Notification"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null);
                    resetForm();
                  }}
                  className="px-6 py-3 rounded-xl border-2 border-gray-400 text-gray-700 font-semibold hover:bg-gray-100 transition duration-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Notification List */}
        <div className="bg-white rounded-3xl shadow-xl p-6 animate-fadeIn">

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5">
            <h2 className="text-2xl font-bold text-blue-950">
              Notification List
            </h2>

            <input
              type="text"
              placeholder="Search notifications..."
              className="w-full md:w-80 p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-4 rounded-l-xl">#</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Audience</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Year</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 rounded-r-xl text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredNotifications.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-blue-50 transition duration-300"
                  >
                    <td className="p-4">{index + 1}</td>

                    <td className="p-4">
                      <p className="font-semibold text-blue-950">
                        {item.title}
                      </p>
                      <p className="text-sm text-gray-500 line-clamp-1">
                        {item.message}
                      </p>
                    </td>

                    <td className="p-4">{item.audience}</td>
                    <td className="p-4">{item.department}</td>
                    <td className="p-4">{item.year}</td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          item.priority === "High"
                            ? "bg-red-100 text-red-700"
                            : item.priority === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.priority}
                      </span>
                    </td>

                    <td className="p-4">{item.date}</td>

                    <td className="p-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(item)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredNotifications.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="text-center p-6 text-gray-500"
                    >
                      No notifications found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filteredNotifications.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-blue-950">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {item.message}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      item.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : item.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 text-gray-700">
                  <p>Audience: {item.audience}</p>
                  <p>Dept: {item.department}</p>
                  <p>Year: {item.year}</p>
                  <p>Date: {item.date}</p>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {filteredNotifications.length === 0 && (
              <p className="text-center text-gray-500">
                No notifications found
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}