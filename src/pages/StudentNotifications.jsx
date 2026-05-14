import StudentSidebar from "../components/StudentSidebar";

export default function StudentNotifications() {
  const notifications = [
    {
      id: 1,
      title: "Semester 5 Result Date Announced",
      category: "Result",
      message:
        "Semester 5 examination results will be published on 25 June 2026 through the student portal.",
      date: "13 May 2026",
      time: "10:30 AM",
      status: "Unread",
      priority: "High",
    },
    {
      id: 2,
      title: "College Holiday Notice",
      category: "Holiday",
      message:
        "College will remain closed on 17 May 2026 due to a public holiday.",
      date: "12 May 2026",
      time: "04:00 PM",
      status: "Unread",
      priority: "Medium",
    },
    {
      id: 3,
      title: "Internal Exam Timetable Released",
      category: "Exam",
      message:
        "Internal assessment timetable for Semester 5 has been released. Students are requested to check the exam section.",
      date: "10 May 2026",
      time: "09:15 AM",
      status: "Read",
      priority: "High",
    },
    {
      id: 4,
      title: "Fees Payment Reminder",
      category: "Fees",
      message:
        "Students with pending semester fees are requested to complete payment before 30 May 2026.",
      date: "08 May 2026",
      time: "02:45 PM",
      status: "Unread",
      priority: "High",
    },
    {
      id: 5,
      title: "Campus Placement Training",
      category: "Placement",
      message:
        "Placement training session will begin from 20 May 2026 for final year students.",
      date: "06 May 2026",
      time: "11:00 AM",
      status: "Read",
      priority: "Medium",
    },
    {
      id: 6,
      title: "College Cultural Event",
      category: "Event",
      message:
        "Annual cultural event registrations are open. Interested students can register with their department coordinator.",
      date: "05 May 2026",
      time: "01:30 PM",
      status: "Read",
      priority: "Low",
    },
  ];

  const unreadCount = notifications.filter(
    (item) => item.status === "Unread"
  ).length;

  const highPriorityCount = notifications.filter(
    (item) => item.priority === "High"
  ).length;

  const resultUpdates = notifications.filter(
    (item) => item.category === "Result"
  ).length;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
                Notifications
              </h1>
              <p className="text-gray-500 mt-2">
                Stay updated with college news, results, holidays and important announcements.
              </p>
            </div>

            <div className="bg-blue-950 text-white px-6 py-4 rounded-2xl shadow-lg w-fit">
              <p className="text-blue-200 text-sm">Unread</p>
              <h2 className="text-3xl font-bold">{unreadCount}</h2>
            </div>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            title="Unread Notifications"
            value={unreadCount}
            color="text-blue-700"
          />

          <SummaryCard
            title="High Priority"
            value={highPriorityCount}
            color="text-red-600"
          />

          <SummaryCard
            title="Result Updates"
            value={resultUpdates}
            color="text-green-700"
          />
        </section>

        {/* Notification List */}
        <section className="space-y-5">
          {notifications.map((item, index) => (
            <div
              key={item.id}
              className={`rounded-3xl p-6 shadow-xl border transition duration-300 hover:-translate-y-1 animate-fadeIn ${
                item.status === "Unread"
                  ? "bg-white border-blue-200"
                  : "bg-white/80 border-white"
              }`}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="flex flex-col lg:flex-row justify-between gap-4">
                {/* Left Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <CategoryBadge category={item.category} />
                    <PriorityBadge priority={item.priority} />
                    <StatusBadge status={item.status} />
                  </div>

                  <h2 className="text-2xl font-bold text-blue-950 mb-2">
                    {item.title}
                  </h2>

                  <p className="text-gray-600 leading-relaxed">
                    {item.message}
                  </p>
                </div>

                {/* Right Date */}
                <div className="lg:text-right min-w-[160px]">
                  <p className="text-gray-500 font-medium">{item.date}</p>
                  <p className="text-gray-400 text-sm">{item.time}</p>

                  {item.status === "Unread" && (
                    <button className="mt-4 bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-xl font-semibold transition duration-300 shadow-md">
                      Mark as Read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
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

function CategoryBadge({ category }) {
  const styles = {
    Result: "bg-green-100 text-green-700",
    Holiday: "bg-yellow-100 text-yellow-700",
    Exam: "bg-purple-100 text-purple-700",
    Fees: "bg-red-100 text-red-700",
    Placement: "bg-blue-100 text-blue-700",
    Event: "bg-pink-100 text-pink-700",
  };

  return (
    <span
      className={`px-4 py-2 rounded-full text-sm font-semibold ${
        styles[category] || "bg-gray-100 text-gray-700"
      }`}
    >
      {category}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-red-600 text-white",
    Medium: "bg-orange-500 text-white",
    Low: "bg-gray-500 text-white",
  };

  return (
    <span
      className={`px-4 py-2 rounded-full text-sm font-semibold ${
        styles[priority]
      }`}
    >
      {priority}
    </span>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`px-4 py-2 rounded-full text-sm font-semibold ${
        status === "Unread"
          ? "bg-blue-100 text-blue-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}