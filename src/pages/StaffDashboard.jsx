import StaffSidebar from "../components/StaffSidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function StaffDashboard() {
  const attendanceData = [
    { className: "CSE-A", attendance: 92 },
    { className: "CSE-B", attendance: 87 },
    { className: "IT-A", attendance: 90 },
    { className: "ECE-A", attendance: 82 },
    { className: "EEE-A", attendance: 78 },
  ];

  const resultData = [
    { name: "Passed", value: 78 },
    { name: "Reattempt", value: 12 },
    { name: "Pending", value: 10 },
  ];

  const upcomingClasses = [
    {
      day: "Monday",
      subject: "Web Development",
      className: "CSE-A",
      time: "09:00 AM - 10:00 AM",
      room: "Lab 3",
    },
    {
      day: "Tuesday",
      subject: "Database Management",
      className: "CSE-B",
      time: "10:00 AM - 11:00 AM",
      room: "Room 204",
    },
    {
      day: "Wednesday",
      subject: "Operating Systems",
      className: "IT-A",
      time: "11:15 AM - 12:15 PM",
      room: "Room 301",
    },
    {
      day: "Thursday",
      subject: "Computer Networks",
      className: "ECE-A",
      time: "01:30 PM - 02:30 PM",
      room: "Lab 2",
    },
  ];

  const requests = [
    {
      name: "Rahul Kumar",
      rollNo: "CS2026-045",
      type: "Half Day Leave",
      date: "2026-05-14",
      status: "Pending",
    },
    {
      name: "Priya S",
      rollNo: "CS2026-051",
      type: "Full Day Leave",
      date: "2026-05-15",
      status: "Approved",
    },
    {
      name: "Arun K",
      rollNo: "CS2026-063",
      type: "Permission",
      date: "2026-05-16",
      status: "Pending",
    },
  ];

  const pieColors = ["#16a34a", "#dc2626", "#f59e0b"];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-indigo-100">
      <StaffSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Mobile Header */}
        <div className="md:hidden bg-purple-950 text-white p-4 rounded-2xl mb-6 shadow-xl">
          <h2 className="text-2xl font-bold">👨‍🏫 Staff Panel</h2>
          <p className="text-purple-200 text-sm">College Staff Portal</p>
        </div>

        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-purple-950">
                Staff Dashboard
              </h1>
              <p className="text-gray-500 mt-2">
                Manage students, attendance, marks, leave requests and class schedules.
              </p>
            </div>

            <div className="bg-purple-950 text-white px-6 py-4 rounded-2xl shadow-lg w-fit">
              <p className="text-purple-200 text-sm">Department</p>
              <h2 className="text-2xl font-bold">Computer Science</h2>
            </div>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Total Students"
            value="240"
            subtitle="Across assigned classes"
            color="text-purple-700"
          />

          <SummaryCard
            title="Assigned Classes"
            value="5"
            subtitle="This semester"
            color="text-blue-700"
          />

          <SummaryCard
            title="Pending Leaves"
            value="8"
            subtitle="Need approval"
            color="text-red-600"
          />

          <SummaryCard
            title="Marks Uploaded"
            value="76%"
            subtitle="Internal assessment"
            color="text-green-700"
          />
        </section>

        {/* Graphs */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Attendance Chart */}
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white animate-slideUp">
            <h2 className="text-2xl font-bold text-purple-950 mb-2">
              Class Attendance Overview
            </h2>
            <p className="text-gray-500 mb-6">
              Attendance percentage by assigned class
            </p>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="className" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="attendance"
                    fill="#7e22ce"
                    radius={[12, 12, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Result Chart */}
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white animate-slideUp">
            <h2 className="text-2xl font-bold text-purple-950 mb-2">
              Result Status Summary
            </h2>
            <p className="text-gray-500 mb-6">
              Student result distribution
            </p>

            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={resultData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    label
                  >
                    {resultData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={pieColors[index % pieColors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap gap-3 justify-center mt-4">
              <Legend color="bg-green-600" label="Passed" />
              <Legend color="bg-red-600" label="Reattempt" />
              <Legend color="bg-yellow-500" label="Pending" />
            </div>
          </div>
        </section>

        {/* Timetable + Requests */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Upcoming Classes */}
          <div className="xl:col-span-2 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-950 mb-6">
              Upcoming Classes
            </h2>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-purple-950 text-white">
                    <th className="p-4 text-left rounded-l-xl">Day</th>
                    <th className="p-4 text-left">Subject</th>
                    <th className="p-4 text-left">Class</th>
                    <th className="p-4 text-left">Time</th>
                    <th className="p-4 text-left rounded-r-xl">Room</th>
                  </tr>
                </thead>

                <tbody>
                  {upcomingClasses.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-purple-50 transition duration-300"
                    >
                      <td className="p-4 font-semibold text-purple-950">
                        {item.day}
                      </td>
                      <td className="p-4">{item.subject}</td>
                      <td className="p-4">{item.className}</td>
                      <td className="p-4">{item.time}</td>
                      <td className="p-4">{item.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {upcomingClasses.map((item, index) => (
                <div
                  key={index}
                  className="bg-purple-50 p-5 rounded-2xl border border-purple-100 shadow-md"
                >
                  <div className="flex justify-between mb-2">
                    <h3 className="font-bold text-purple-950">
                      {item.day}
                    </h3>
                    <span className="bg-purple-700 text-white px-3 py-1 rounded-full text-sm">
                      {item.room}
                    </span>
                  </div>

                  <p className="font-semibold text-gray-700">
                    {item.subject}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {item.className} • {item.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Requests */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-fadeIn">
            <h2 className="text-2xl font-bold text-purple-950 mb-6">
              Recent Requests
            </h2>

            <div className="space-y-4">
              {requests.map((item, index) => (
                <div
                  key={index}
                  className="bg-purple-50 p-4 rounded-2xl border border-purple-100 hover:-translate-y-1 transition duration-300"
                >
                  <div className="flex justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-purple-950">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        {item.rollNo}
                      </p>
                    </div>

                    <StatusBadge status={item.status} />
                  </div>

                  <p className="text-gray-600 mt-3">
                    {item.type}
                  </p>

                  <p className="text-gray-400 text-sm">
                    {item.date}
                  </p>

                  {item.status === "Pending" && (
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <button className="bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl text-sm font-semibold transition duration-300">
                        Approve
                      </button>
                      <button className="bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl text-sm font-semibold transition duration-300">
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({ title, value, subtitle, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn">
      <p className="text-gray-500 font-medium">{title}</p>
      <h2 className={`text-4xl font-bold mt-3 ${color}`}>
        {value}
      </h2>
      <p className="text-gray-400 mt-2 text-sm">
        {subtitle}
      </p>
    </div>
  );
}

function StatusBadge({ status }) {
  const className =
    status === "Approved"
      ? "bg-green-100 text-green-700"
      : status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${className}`}>
      {status}
    </span>
  );
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-3 h-3 rounded-full ${color}`}></span>
      <span className="text-gray-600 text-sm">{label}</span>
    </div>
  );
}   