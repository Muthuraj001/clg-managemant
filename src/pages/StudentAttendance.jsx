import StudentSidebar from "../components/StudentSidebar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function StudentAttendance() {
  const monthlyAttendance = [
    { month: "Jan", attendance: 88 },
    { month: "Feb", attendance: 91 },
    { month: "Mar", attendance: 86 },
    { month: "Apr", attendance: 94 },
    { month: "May", attendance: 92 },
    { month: "Jun", attendance: 89 },
  ];

  const subjectAttendance = [
    {
      subject: "Data Structures",
      totalClasses: 45,
      attended: 42,
      percentage: 93,
      status: "Good",
    },
    {
      subject: "Database Management",
      totalClasses: 40,
      attended: 35,
      percentage: 88,
      status: "Good",
    },
    {
      subject: "Operating Systems",
      totalClasses: 38,
      attended: 30,
      percentage: 79,
      status: "Warning",
    },
    {
      subject: "Computer Networks",
      totalClasses: 42,
      attended: 39,
      percentage: 92,
      status: "Good",
    },
    {
      subject: "Web Development",
      totalClasses: 36,
      attended: 28,
      percentage: 78,
      status: "Warning",
    },
  ];

  const totalClasses = subjectAttendance.reduce(
    (sum, item) => sum + item.totalClasses,
    0
  );

  const attendedClasses = subjectAttendance.reduce(
    (sum, item) => sum + item.attended,
    0
  );

  const overallPercentage = Math.round(
    (attendedClasses / totalClasses) * 100
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
            Attendance
          </h1>
          <p className="text-gray-500 mt-2">
            Track your monthly and subject-wise attendance performance.
          </p>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-700 text-white p-6 rounded-3xl shadow-xl hover:-translate-y-2 transition duration-300 animate-fadeIn">
            <p className="text-blue-100">Overall Attendance</p>
            <h2 className="text-5xl font-bold mt-3">
              {overallPercentage}%
            </h2>
            <p className="mt-3 text-blue-100">
              {overallPercentage >= 85 ? "Excellent attendance" : "Need improvement"}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn">
            <p className="text-gray-500">Total Classes</p>
            <h2 className="text-5xl font-bold text-blue-950 mt-3">
              {totalClasses}
            </h2>
            <p className="mt-3 text-gray-500">
              This semester
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn">
            <p className="text-gray-500">Classes Attended</p>
            <h2 className="text-5xl font-bold text-green-700 mt-3">
              {attendedClasses}
            </h2>
            <p className="mt-3 text-gray-500">
              Present count
            </p>
          </div>
        </section>

        {/* Graphs */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Line Chart */}
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white animate-slideUp">
            <h2 className="text-2xl font-bold text-blue-950 mb-2">
              Monthly Attendance Trend
            </h2>
            <p className="text-gray-500 mb-6">
              Attendance percentage by month
            </p>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyAttendance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#1d4ed8"
                    strokeWidth={4}
                    dot={{ r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white animate-slideUp">
            <h2 className="text-2xl font-bold text-blue-950 mb-2">
              Subject Attendance
            </h2>
            <p className="text-gray-500 mb-6">
              Subject-wise attendance percentage
            </p>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectAttendance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="percentage"
                    fill="#16a34a"
                    radius={[12, 12, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Desktop Table */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-6">
            Subject-wise Attendance Details
          </h2>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-4 text-left rounded-l-xl">Subject</th>
                  <th className="p-4 text-left">Total Classes</th>
                  <th className="p-4 text-left">Attended</th>
                  <th className="p-4 text-left">Percentage</th>
                  <th className="p-4 text-left rounded-r-xl">Status</th>
                </tr>
              </thead>

              <tbody>
                {subjectAttendance.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-blue-50 transition duration-300"
                  >
                    <td className="p-4 font-semibold text-blue-950">
                      {item.subject}
                    </td>
                    <td className="p-4">{item.totalClasses}</td>
                    <td className="p-4">{item.attended}</td>
                    <td className="p-4 font-bold">
                      {item.percentage}%
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          item.status === "Good"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {subjectAttendance.map((item, index) => (
              <div
                key={index}
                className="bg-blue-50 p-5 rounded-2xl shadow-md border border-blue-100"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-bold text-blue-950">
                    {item.subject}
                  </h3>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.status === "Good"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-gray-600">
                  Total Classes: {item.totalClasses}
                </p>
                <p className="text-gray-600">
                  Attended: {item.attended}
                </p>
                <p className="font-bold text-blue-900 mt-2">
                  Attendance: {item.percentage}%
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}