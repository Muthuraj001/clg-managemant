import { useState } from "react";
import StudentSidebar from "../components/StudentSidebar";

export default function StudentPermission() {
  const [leaveType, setLeaveType] = useState("Full Day");
  const [form, setForm] = useState({
    date: "",
    reason: "",
    description: "",
  });

  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      type: "Full Day",
      date: "2026-05-10",
      reason: "Medical",
      description: "Fever and doctor appointment",
      status: "Approved",
      approvedBy: "Class Advisor",
    },
    {
      id: 2,
      type: "Half Day",
      date: "2026-05-12",
      reason: "Personal",
      description: "Family function",
      status: "Pending",
      approvedBy: "-",
    },
    {
      id: 3,
      type: "Full Day",
      date: "2026-04-28",
      reason: "Emergency",
      description: "Urgent family emergency",
      status: "Rejected",
      approvedBy: "HOD",
    },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.reason || !form.description) {
      alert("All fields are mandatory");
      return;
    }

    const newRequest = {
      id: leaveRequests.length + 1,
      type: leaveType,
      date: form.date,
      reason: form.reason,
      description: form.description,
      status: "Pending",
      approvedBy: "-",
    };

    setLeaveRequests([newRequest, ...leaveRequests]);

    alert("Leave request submitted successfully");

    setForm({
      date: "",
      reason: "",
      description: "",
    });

    setLeaveType("Full Day");
  };

  const approvedCount = leaveRequests.filter(
    (item) => item.status === "Approved"
  ).length;

  const pendingCount = leaveRequests.filter(
    (item) => item.status === "Pending"
  ).length;

  const rejectedCount = leaveRequests.filter(
    (item) => item.status === "Rejected"
  ).length;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
            Permission & Leave
          </h1>
          <p className="text-gray-500 mt-2">
            Apply for full-day leave, half-day leave and track approval status.
          </p>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            title="Approved Leaves"
            value={approvedCount}
            color="text-green-700"
          />
          <SummaryCard
            title="Pending Requests"
            value={pendingCount}
            color="text-yellow-600"
          />
          <SummaryCard
            title="Rejected Requests"
            value={rejectedCount}
            color="text-red-600"
          />
        </section>

        {/* Form + History */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Leave Form */}
          <div className="xl:col-span-1 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-fadeIn">
            <h2 className="text-2xl font-bold text-blue-950 mb-6">
              Apply Leave
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Leave Type */}
              <div>
                <label className="block text-gray-600 font-semibold mb-2">
                  Leave Type
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLeaveType("Full Day")}
                    className={`py-3 rounded-xl font-semibold transition duration-300 ${
                      leaveType === "Full Day"
                        ? "bg-blue-700 text-white shadow-lg"
                        : "bg-blue-50 text-blue-900 hover:bg-blue-100"
                    }`}
                  >
                    Full Day
                  </button>

                  <button
                    type="button"
                    onClick={() => setLeaveType("Half Day")}
                    className={`py-3 rounded-xl font-semibold transition duration-300 ${
                      leaveType === "Half Day"
                        ? "bg-blue-700 text-white shadow-lg"
                        : "bg-blue-50 text-blue-900 hover:bg-blue-100"
                    }`}
                  >
                    Half Day
                  </button>
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-gray-600 font-semibold mb-2">
                  Leave Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                />
              </div>

              {/* Reason */}
              <div>
                <label className="block text-gray-600 font-semibold mb-2">
                  Reason
                </label>
                <select
                  value={form.reason}
                  className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                  onChange={(e) =>
                    setForm({ ...form, reason: e.target.value })
                  }
                >
                  <option value="">Select Reason</option>
                  <option value="Medical">Medical</option>
                  <option value="Personal">Personal</option>
                  <option value="Family Function">Family Function</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-gray-600 font-semibold mb-2">
                  Description
                </label>
                <textarea
                  rows="4"
                  placeholder="Enter leave description"
                  value={form.description}
                  className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300"
              >
                Submit Request
              </button>
            </form>
          </div>

          {/* Leave History */}
          <div className="xl:col-span-2 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-slideUp">
            <h2 className="text-2xl font-bold text-blue-950 mb-6">
              Leave Request History
            </h2>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-950 text-white">
                    <th className="p-4 text-left rounded-l-xl">Type</th>
                    <th className="p-4 text-left">Date</th>
                    <th className="p-4 text-left">Reason</th>
                    <th className="p-4 text-left">Approved By</th>
                    <th className="p-4 text-left rounded-r-xl">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {leaveRequests.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b hover:bg-blue-50 transition duration-300"
                    >
                      <td className="p-4 font-semibold text-blue-950">
                        {item.type}
                      </td>
                      <td className="p-4">{item.date}</td>
                      <td className="p-4">{item.reason}</td>
                      <td className="p-4">{item.approvedBy}</td>
                      <td className="p-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {leaveRequests.map((item) => (
                <div
                  key={item.id}
                  className="bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-md"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-blue-950">
                      {item.type}
                    </h3>
                    <StatusBadge status={item.status} />
                  </div>

                  <p className="text-gray-600">Date: {item.date}</p>
                  <p className="text-gray-600">Reason: {item.reason}</p>
                  <p className="text-gray-600">
                    Approved By: {item.approvedBy}
                  </p>
                  <p className="text-gray-500 mt-2 text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn">
      <p className="text-gray-500 font-medium">{title}</p>
      <h2 className={`text-4xl font-bold mt-3 ${color}`}>
        {value}
      </h2>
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
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${className}`}>
      {status}
    </span>
  );
}