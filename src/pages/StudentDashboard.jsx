import StudentSidebar from "../components/StudentSidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

export default function StudentDashboard() {
  const marksData = [
    { subject: "Tamil", marks: 82 },
    { subject: "English", marks: 76 },
    { subject: "Maths", marks: 91 },
    { subject: "Physics", marks: 84 },
    { subject: "Chemistry", marks: 79 },
    { subject: "CS", marks: 95 },
  ];

  const attendanceData = [
    { month: "Jan", attendance: 88 },
    { month: "Feb", attendance: 91 },
    { month: "Mar", attendance: 86 },
    { month: "Apr", attendance: 94 },
    { month: "May", attendance: 92 },
  ];

  const timetable = [
    {
      day: "Monday",
      subject: "Data Structures",
      time: "09:00 AM - 10:00 AM",
      faculty: "Mr. Kumar",
      room: "Lab 1",
    },
    {
      day: "Tuesday",
      subject: "Database Management",
      time: "10:00 AM - 11:00 AM",
      faculty: "Ms. Priya",
      room: "Room 204",
    },
    {
      day: "Wednesday",
      subject: "Operating Systems",
      time: "11:15 AM - 12:15 PM",
      faculty: "Dr. Raj",
      room: "Room 301",
    },
    {
      day: "Thursday",
      subject: "Computer Networks",
      time: "01:30 PM - 02:30 PM",
      faculty: "Mr. Arun",
      room: "Lab 2",
    },
    {
      day: "Friday",
      subject: "Web Development",
      time: "02:45 PM - 03:45 PM",
      faculty: "Ms. Divya",
      room: "Lab 3",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 overflow-hidden md:ml-64">
        {/* Mobile Header */}
        <div className="md:hidden bg-blue-950 text-white p-4 rounded-2xl mb-6 shadow-xl animate-fadeIn">
          <h2 className="text-2xl font-bold">🎓 Student Panel</h2>
          <p className="text-blue-200 text-sm">College Portal Dashboard</p>
        </div>

        {/* Top Header */}
        <section className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
                Student Dashboard
              </h1>
              <p className="text-gray-500 mt-2">
                Welcome back, track your marks, attendance and semester schedule.
              </p>
            </div>

            <div className="bg-blue-950 text-white px-6 py-4 rounded-2xl shadow-lg">
              <p className="text-sm text-blue-200">Current Semester</p>
              <h2 className="text-2xl font-bold">Semester 5</h2>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn">
            <p className="text-gray-500 font-medium">Overall Attendance</p>
            <h2 className="text-4xl font-bold text-blue-700 mt-3">92%</h2>
            <p className="text-green-600 mt-2 text-sm">Good standing</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn delay-100">
            <p className="text-gray-500 font-medium">Average Marks</p>
            <h2 className="text-4xl font-bold text-green-700 mt-3">84.5%</h2>
            <p className="text-green-600 mt-2 text-sm">Improving performance</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn delay-200">
            <p className="text-gray-500 font-medium">Pending Fees</p>
            <h2 className="text-4xl font-bold text-red-600 mt-3">₹0</h2>
            <p className="text-gray-500 mt-2 text-sm">No dues available</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn delay-300">
            <p className="text-gray-500 font-medium">Notifications</p>
            <h2 className="text-4xl font-bold text-orange-600 mt-3">5</h2>
            <p className="text-gray-500 mt-2 text-sm">New announcements</p>
          </div>
        </section>

        {/* Graph Section */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Marks Graph */}
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white animate-slideUp">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-blue-950">
                Subject Marks Graph
              </h2>
              <p className="text-gray-500 text-sm">
                Current semester subject-wise marks
              </p>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={marksData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="marks"
                    radius={[12, 12, 0, 0]}
                    fill="#1d4ed8"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Attendance Graph */}
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white animate-slideUp">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-blue-950">
                Attendance Graph
              </h2>
              <p className="text-gray-500 text-sm">
                Monthly attendance percentage
              </p>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#16a34a"
                    strokeWidth={4}
                    dot={{ r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Timetable */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-blue-950">
                Upcoming Semester Timetable
              </h2>
              <p className="text-gray-500">
                Weekly academic schedule for the upcoming semester
              </p>
            </div>

            <span className="bg-blue-100 text-blue-800 px-5 py-3 rounded-2xl font-semibold">
              Semester 5
            </span>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-4 text-left rounded-l-xl">Day</th>
                  <th className="p-4 text-left">Subject</th>
                  <th className="p-4 text-left">Time</th>
                  <th className="p-4 text-left">Faculty</th>
                  <th className="p-4 text-left rounded-r-xl">Room</th>
                </tr>
              </thead>

              <tbody>
                {timetable.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-blue-50 transition duration-300"
                  >
                    <td className="p-4 font-semibold text-blue-900">
                      {item.day}
                    </td>
                    <td className="p-4">{item.subject}</td>
                    <td className="p-4">{item.time}</td>
                    <td className="p-4">{item.faculty}</td>
                    <td className="p-4">{item.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {timetable.map((item, index) => (
              <div
                key={index}
                className="bg-blue-50 p-5 rounded-2xl shadow-md border border-blue-100 hover:scale-[1.02] transition duration-300"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold text-blue-950">
                    {item.day}
                  </h3>
                  <span className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm">
                    {item.room}
                  </span>
                </div>

                <p className="text-gray-700 font-semibold">
                  {item.subject}
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  {item.time}
                </p>

                <p className="text-gray-600 text-sm mt-2">
                  Faculty: {item.faculty}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}