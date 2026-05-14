import { useState } from "react";
import StaffSidebar from "../components/StaffSidebar";

export default function StaffAttendanceEntry() {
  const [date, setDate] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      rollNo: "CS101",
      department: "Computer Science",
      year: "1st Year",
      status: "Present",
    },
    {
      id: 2,
      name: "Priya Sharma",
      rollNo: "CS102",
      department: "Information Technology",
      year: "2nd Year",
      status: "Present",
    },
    {
      id: 3,
      name: "Rahul Raj",
      rollNo: "CS103",
      department: "Computer Science",
      year: "1st Year",
      status: "Absent",
    },
  ]);

  const handleStatusChange = (id, status) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? {
              ...student,
              status,
            }
          : student
      )
    );
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "" || student.department === department;

    const matchesYear = year === "" || student.year === year;

    return matchesSearch && matchesDepartment && matchesYear;
  });

  const totalStudents = filteredStudents.length;
  const presentCount = filteredStudents.filter(
    (student) => student.status === "Present"
  ).length;
  const absentCount = filteredStudents.filter(
    (student) => student.status === "Absent"
  ).length;

  const handleSaveAttendance = () => {
    if (!date) {
      alert("Please select attendance date");
      return;
    }

    if (!department) {
      alert("Please select department");
      return;
    }

    if (!year) {
      alert("Please select year");
      return;
    }

    console.log("Attendance Date:", date);
    console.log("Department:", department);
    console.log("Year:", year);
    console.log("Attendance Data:", filteredStudents);

    alert("Attendance saved successfully");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <StaffSidebar />

      <div className="md:ml-64 min-h-screen p-6">

        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-blue-950">
            Attendance Entry
          </h1>
          <p className="text-gray-500 mt-2">
            Mark daily attendance for students
          </p>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-blue-950 mb-5">
            Attendance Filters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="date"
              className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <select
              className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Select Department</option>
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
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">Select Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="Final Year">Final Year</option>
            </select>

            <input
              type="text"
              placeholder="Search student..."
              className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500 font-semibold">Total Students</p>
            <h2 className="text-4xl font-bold text-blue-950 mt-2">
              {totalStudents}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500 font-semibold">Present</p>
            <h2 className="text-4xl font-bold text-green-700 mt-2">
              {presentCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500 font-semibold">Absent</p>
            <h2 className="text-4xl font-bold text-red-700 mt-2">
              {absentCount}
            </h2>
          </div>

        </div>

        {/* Attendance List */}
        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5">
            <h2 className="text-2xl font-bold text-blue-950">
              Student Attendance List
            </h2>

            <button
              onClick={handleSaveAttendance}
              className="bg-blue-950 hover:bg-blue-900 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300"
            >
              Save Attendance
            </button>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-4 rounded-l-xl">#</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Roll No</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Year</th>
                  <th className="p-4 rounded-r-xl text-center">
                    Attendance
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student, index) => (
                  <tr
                    key={student.id}
                    className="border-b hover:bg-blue-50 transition duration-300"
                  >
                    <td className="p-4">{index + 1}</td>
                    <td className="p-4 font-semibold">{student.name}</td>
                    <td className="p-4">{student.rollNo}</td>
                    <td className="p-4">{student.department}</td>
                    <td className="p-4">{student.year}</td>
                    <td className="p-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() =>
                            handleStatusChange(student.id, "Present")
                          }
                          className={`px-4 py-2 rounded-lg font-semibold transition duration-300 ${
                            student.status === "Present"
                              ? "bg-green-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-green-100"
                          }`}
                        >
                          Present
                        </button>

                        <button
                          onClick={() =>
                            handleStatusChange(student.id, "Absent")
                          }
                          className={`px-4 py-2 rounded-lg font-semibold transition duration-300 ${
                            student.status === "Absent"
                              ? "bg-red-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-red-100"
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center p-6 text-gray-500"
                    >
                      No students found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="border border-gray-200 rounded-2xl p-4 shadow-sm"
              >
                <h3 className="text-xl font-bold text-blue-950">
                  {student.name}
                </h3>

                <p className="text-gray-600 mt-1">
                  Roll No: {student.rollNo}
                </p>
                <p className="text-gray-600">
                  Department: {student.department}
                </p>
                <p className="text-gray-600">
                  Year: {student.year}
                </p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() =>
                      handleStatusChange(student.id, "Present")
                    }
                    className={`flex-1 py-2 rounded-xl font-semibold ${
                      student.status === "Present"
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    Present
                  </button>

                  <button
                    onClick={() =>
                      handleStatusChange(student.id, "Absent")
                    }
                    className={`flex-1 py-2 rounded-xl font-semibold ${
                      student.status === "Absent"
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <p className="text-center text-gray-500">
                No students found
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}