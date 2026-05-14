export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-blue-900 text-white p-4">
        <h1 className="text-3xl font-bold">
          College Dashboard
        </h1>
      </div>

      <div className="grid md:grid-cols-4 gap-6 p-8">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold">
            Students
          </h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold">
            Faculty
          </h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold">
            Attendance
          </h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold">
            Events
          </h2>
        </div>

      </div>
    </div>
  );
}