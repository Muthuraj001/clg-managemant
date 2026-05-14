import { useState } from "react";
import StaffSidebar from "../components/StaffSidebar";

export default function StaffUploadMarks() {
  const [marks, setMarks] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      rollNo: "CS101",
      department: "Computer Science",
      subject: "React JS",
      internal: 42,
      external: 48,
      total: 90,
      grade: "A+",
    },
    {
      id: 2,
      name: "Priya Sharma",
      rollNo: "CS102",
      department: "Information Technology",
      subject: "Node JS",
      internal: 38,
      external: 44,
      total: 82,
      grade: "A",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    department: "",
    subject: "",
    internal: "",
    external: "",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const calculateGrade = (total) => {
    if (total >= 90) return "A+";
    if (total >= 80) return "A";
    if (total >= 70) return "B+";
    if (total >= 60) return "B";
    if (total >= 50) return "C";
    return "Fail";
  };

  const resetForm = () => {
    setForm({
      name: "",
      rollNo: "",
      department: "",
      subject: "",
      internal: "",
      external: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.rollNo ||
      !form.department ||
      !form.subject ||
      !form.internal ||
      !form.external
    ) {
      alert("All fields are mandatory");
      return;
    }

    const internalMark = Number(form.internal);
    const externalMark = Number(form.external);

    if (internalMark < 0 || internalMark > 50) {
      alert("Internal mark must be between 0 and 50");
      return;
    }

    if (externalMark < 0 || externalMark > 50) {
      alert("External mark must be between 0 and 50");
      return;
    }

    const total = internalMark + externalMark;
    const grade = calculateGrade(total);

    if (editId) {
      setMarks(
        marks.map((mark) =>
          mark.id === editId
            ? {
                ...mark,
                ...form,
                internal: internalMark,
                external: externalMark,
                total,
                grade,
              }
            : mark
        )
      );

      alert("Marks updated successfully");
      setEditId(null);
    } else {
      const newMark = {
        id: Date.now(),
        ...form,
        internal: internalMark,
        external: externalMark,
        total,
        grade,
      };

      setMarks([...marks, newMark]);
      alert("Marks uploaded successfully");
    }

    resetForm();
  };

  const handleEdit = (mark) => {
    setForm({
      name: mark.name,
      rollNo: mark.rollNo,
      department: mark.department,
      subject: mark.subject,
      internal: mark.internal,
      external: mark.external,
    });

    setEditId(mark.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this mark record?"
    );

    if (confirmDelete) {
      setMarks(marks.filter((mark) => mark.id !== id));
      alert("Mark record deleted successfully");
    }
  };

  const filteredMarks = marks.filter((mark) => {
    return (
      mark.name.toLowerCase().includes(search.toLowerCase()) ||
      mark.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      mark.department.toLowerCase().includes(search.toLowerCase()) ||
      mark.subject.toLowerCase().includes(search.toLowerCase())
    );
  });

  const averageMark =
    marks.length > 0
      ? Math.round(
          marks.reduce((sum, mark) => sum + mark.total, 0) / marks.length
        )
      : 0;

  const passCount = marks.filter((mark) => mark.grade !== "Fail").length;
  const failCount = marks.filter((mark) => mark.grade === "Fail").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StaffSidebar />

      <div className="md:ml-64 min-h-screen p-6">

        {/* Header */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl p-6 mb-6 border border-white animate-fadeIn">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
            Upload Marks
          </h1>
          <p className="text-gray-500 mt-2">
            Add, update and manage student marks
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp">
            <p className="text-gray-500 font-semibold">Total Records</p>
            <h2 className="text-4xl font-bold text-blue-950 mt-2">
              {marks.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp delay-100">
            <p className="text-gray-500 font-semibold">Average Mark</p>
            <h2 className="text-4xl font-bold text-purple-700 mt-2">
              {averageMark}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp delay-200">
            <p className="text-gray-500 font-semibold">Passed</p>
            <h2 className="text-4xl font-bold text-green-700 mt-2">
              {passCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300 animate-slideUp delay-300">
            <p className="text-gray-500 font-semibold">Failed</p>
            <h2 className="text-4xl font-bold text-red-700 mt-2">
              {failCount}
            </h2>
          </div>

        </div>

        {/* Upload Form */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 animate-fadeIn">
          <h2 className="text-2xl font-bold text-blue-950 mb-5">
            {editId ? "Edit Marks" : "Upload New Marks"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

              <input
                type="text"
                placeholder="Student Name"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Roll Number"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition"
                value={form.rollNo}
                onChange={(e) =>
                  setForm({ ...form, rollNo: e.target.value })
                }
              />

              <select
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition"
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

              <input
                type="text"
                placeholder="Subject"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="Internal Mark / 50"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition"
                value={form.internal}
                onChange={(e) =>
                  setForm({ ...form, internal: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="External Mark / 50"
                className="p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition"
                value={form.external}
                onChange={(e) =>
                  setForm({ ...form, external: e.target.value })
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
                {editId ? "Update Marks" : "Upload Marks"}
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

        {/* Marks List */}
        <div className="bg-white rounded-3xl shadow-xl p-6 animate-fadeIn">

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5">
            <h2 className="text-2xl font-bold text-blue-950">
              Marks Records
            </h2>

            <input
              type="text"
              placeholder="Search marks..."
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
                  <th className="p-4">Department</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Internal</th>
                  <th className="p-4">External</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Grade</th>
                  <th className="p-4 rounded-r-xl text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredMarks.map((mark, index) => (
                  <tr
                    key={mark.id}
                    className="border-b hover:bg-blue-50 transition duration-300"
                  >
                    <td className="p-4">{index + 1}</td>
                    <td className="p-4 font-semibold">{mark.name}</td>
                    <td className="p-4">{mark.rollNo}</td>
                    <td className="p-4">{mark.department}</td>
                    <td className="p-4">{mark.subject}</td>
                    <td className="p-4">{mark.internal}</td>
                    <td className="p-4">{mark.external}</td>
                    <td className="p-4 font-bold">{mark.total}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          mark.grade === "Fail"
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {mark.grade}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(mark)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(mark.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredMarks.length === 0 && (
                  <tr>
                    <td
                      colSpan="10"
                      className="text-center p-6 text-gray-500"
                    >
                      No marks found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filteredMarks.map((mark) => (
              <div
                key={mark.id}
                className="border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-blue-950">
                      {mark.name}
                    </h3>
                    <p className="text-gray-600">
                      Roll No: {mark.rollNo}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      mark.grade === "Fail"
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {mark.grade}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 text-gray-700">
                  <p>Subject: {mark.subject}</p>
                  <p>Dept: {mark.department}</p>
                  <p>Internal: {mark.internal}</p>
                  <p>External: {mark.external}</p>
                  <p className="font-bold">Total: {mark.total}</p>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(mark)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(mark.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {filteredMarks.length === 0 && (
              <p className="text-center text-gray-500">
                No marks found
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}