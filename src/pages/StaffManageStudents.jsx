import { useState } from "react";
import StaffSidebar from "../components/StaffSidebar";

export default function StaffManageStudents() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      rollNo: "CS101",
      email: "arun@example.com",
      mobile: "9876543210",
      department: "Computer Science",
      year: "1st Year",
    },
    {
      id: 2,
      name: "Priya Sharma",
      rollNo: "CS102",
      email: "priya@example.com",
      mobile: "9876501234",
      department: "Information Technology",
      year: "2nd Year",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    email: "",
    mobile: "",
    department: "",
    year: "",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const resetForm = () => {
    setForm({
      name: "",
      rollNo: "",
      email: "",
      mobile: "",
      department: "",
      year: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.rollNo ||
      !form.email ||
      !form.mobile ||
      !form.department ||
      !form.year
    ) {
      alert("All fields are mandatory");
      return;
    }

    if (form.mobile.length !== 10) {
      alert("Mobile number must be 10 digits");
      return;
    }

    if (editId) {
      setStudents(
        students.map((student) =>
          student.id === editId ? { ...student, ...form } : student
        )
      );

      alert("Student updated successfully");
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...form,
      };

      setStudents([...students, newStudent]);
      alert("Student added successfully");
    }

    resetForm();
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      email: student.email,
      mobile: student.mobile,
      department: student.department,
      year: student.year,
    });

    setEditId(student.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));
      alert("Student deleted successfully");
    }
  };

  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase()) ||
      student.year.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-slate-100">
      <StaffSidebar />

      {/* Page Content */}
      <div className="md:ml-64 min-h-screen p-6">

        {/* Page Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-blue-950">
            Manage Students
          </h1>
          <p className="text-gray-500 mt-2">
            Staff can add, edit, delete and search student details
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500 font-semibold">Total Students</p>
            <h2 className="text-4xl font-bold text-blue-950 mt-2">
              {students.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500 font-semibold">Departments</p>
            <h2 className="text-4xl font-bold text-purple-700 mt-2">
              5
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500 font-semibold">Active Records</p>
            <h2 className="text-4xl font-bold text-green-700 mt-2">
              {filteredStudents.length}
            </h2>
          </div>

        </div>

        {/* Add Student Form */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-blue-950 mb-5">
            {editId ? "Edit Student" : "Add New Student"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

              <input
                type="text"
                placeholder="Student Name"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Roll Number"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.rollNo}
                onChange={(e) =>
                  setForm({ ...form, rollNo: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email Address"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.mobile}
                onChange={(e) =>
                  setForm({ ...form, mobile: e.target.value })
                }
              />

              <select
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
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
                value={form.year}
                onChange={(e) =>
                  setForm({ ...form, year: e.target.value })
                }
              >
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="Final Year">Final Year</option>
              </select>

            </div>

            <div className="flex flex-col md:flex-row gap-4 mt-5">
              <button
                type="submit"
                className={`px-6 py-3 rounded-xl text-white font-semibold shadow-lg transition duration-300 ${
                  editId
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "bg-blue-950 hover:bg-blue-900"
                }`}
              >
                {editId ? "Update Student" : "Add Student"}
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

        {/* Student List */}
        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5">
            <h2 className="text-2xl font-bold text-blue-950">
              Student List
            </h2>

            <input
              type="text"
              placeholder="Search student..."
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
                  <th className="p-4">Name</th>
                  <th className="p-4">Roll No</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Year</th>
                  <th className="p-4 rounded-r-xl text-center">
                    Actions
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
                    <td className="p-4">{student.email}</td>
                    <td className="p-4">{student.mobile}</td>
                    <td className="p-4">{student.department}</td>
                    <td className="p-4">{student.year}</td>
                    <td className="p-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(student)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(student.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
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
                  Email: {student.email}
                </p>
                <p className="text-gray-600">
                  Mobile: {student.mobile}
                </p>
                <p className="text-gray-600">
                  Department: {student.department}
                </p>
                <p className="text-gray-600">
                  Year: {student.year}
                </p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(student)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(student.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl"
                  >
                    Delete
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