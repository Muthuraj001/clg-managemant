import StudentSidebar from "../components/StudentSidebar";

export default function StudentMarks() {
  const semesters = [
    {
      semester: "Semester 1",
      gpa: "8.1",
      status: "Passed",
      subjects: [
        {
          code: "ENG101",
          name: "English",
          marks: 78,
          grade: "B+",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "MAT101",
          name: "Mathematics I",
          marks: 82,
          grade: "A",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "PHY101",
          name: "Physics",
          marks: 69,
          grade: "B",
          result: "Pass",
          attempt: "Regular",
        },
      ],
    },
    {
      semester: "Semester 2",
      gpa: "7.6",
      status: "Passed",
      subjects: [
        {
          code: "MAT201",
          name: "Mathematics II",
          marks: 75,
          grade: "B+",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "CHE201",
          name: "Chemistry",
          marks: 72,
          grade: "B+",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "CSE201",
          name: "Programming in C",
          marks: 84,
          grade: "A",
          result: "Pass",
          attempt: "Regular",
        },
      ],
    },
    {
      semester: "Semester 3",
      gpa: "7.2",
      status: "Reattempt Cleared",
      subjects: [
        {
          code: "CSE301",
          name: "Data Structures",
          marks: 88,
          grade: "A",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "MAT301",
          name: "Discrete Mathematics",
          marks: 41,
          grade: "C",
          result: "Pass",
          attempt: "Reattempt Cleared",
        },
        {
          code: "CSE302",
          name: "Digital Logic",
          marks: 67,
          grade: "B",
          result: "Pass",
          attempt: "Regular",
        },
      ],
    },
    {
      semester: "Semester 4",
      gpa: "Pending",
      status: "Reattempt Pending",
      subjects: [
        {
          code: "CSE401",
          name: "Operating Systems",
          marks: 81,
          grade: "A",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "CSE402",
          name: "Database Management",
          marks: 35,
          grade: "RA",
          result: "Reattempt",
          attempt: "Reattempt Pending",
        },
        {
          code: "CSE403",
          name: "Computer Networks",
          marks: 74,
          grade: "B+",
          result: "Pass",
          attempt: "Regular",
        },
      ],
    },
    {
      semester: "Semester 5",
      gpa: "In Progress",
      status: "Current",
      subjects: [
        {
          code: "CSE501",
          name: "Web Development",
          marks: 92,
          grade: "A+",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "CSE502",
          name: "Software Engineering",
          marks: 86,
          grade: "A",
          result: "Pass",
          attempt: "Regular",
        },
        {
          code: "CSE503",
          name: "Cloud Computing",
          marks: 0,
          grade: "Pending",
          result: "Pending",
          attempt: "Regular",
        },
      ],
    },
  ];

  const totalSubjects = semesters.reduce(
    (total, sem) => total + sem.subjects.length,
    0
  );

  const reattemptSubjects = semesters
    .flatMap((sem) => sem.subjects)
    .filter((sub) => sub.result === "Reattempt" || sub.attempt.includes("Reattempt"));

  const passedSubjects = semesters
    .flatMap((sem) => sem.subjects)
    .filter((sub) => sub.result === "Pass").length;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
            Marks & Results
          </h1>
          <p className="text-gray-500 mt-2">
            View all semester marks, grades and reattempt subject details.
          </p>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Total Subjects"
            value={totalSubjects}
            color="text-blue-700"
          />

          <SummaryCard
            title="Passed Subjects"
            value={passedSubjects}
            color="text-green-700"
          />

          <SummaryCard
            title="Reattempt Records"
            value={reattemptSubjects.length}
            color="text-red-600"
          />

          <SummaryCard
            title="Current Semester"
            value="Sem 5"
            color="text-purple-700"
          />
        </section>

        {/* Reattempt Alert */}
        {reattemptSubjects.length > 0 && (
          <section className="bg-red-50 border border-red-200 rounded-3xl p-6 mb-8 shadow-lg animate-fadeIn">
            <h2 className="text-2xl font-bold text-red-700 mb-3">
              Reattempt Subjects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reattemptSubjects.map((subject, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-2xl border border-red-100"
                >
                  <h3 className="font-bold text-red-700">
                    {subject.name}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Code: {subject.code}
                  </p>
                  <p className="text-gray-600 mt-1">
                    Status: {subject.attempt}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Semester List */}
        <section className="space-y-8">
          {semesters.map((sem, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-slideUp"
            >
              {/* Semester Header */}
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-blue-950">
                    {sem.semester}
                  </h2>
                  <p className="text-gray-500">
                    GPA: {sem.gpa}
                  </p>
                </div>

                <span
                  className={`px-5 py-3 rounded-2xl font-semibold w-fit ${
                    sem.status === "Passed"
                      ? "bg-green-100 text-green-700"
                      : sem.status === "Current"
                      ? "bg-blue-100 text-blue-700"
                      : sem.status.includes("Reattempt")
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {sem.status}
                </span>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-blue-950 text-white">
                      <th className="p-4 text-left rounded-l-xl">Code</th>
                      <th className="p-4 text-left">Subject</th>
                      <th className="p-4 text-left">Marks</th>
                      <th className="p-4 text-left">Grade</th>
                      <th className="p-4 text-left">Result</th>
                      <th className="p-4 text-left rounded-r-xl">Attempt</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sem.subjects.map((subject, i) => (
                      <tr
                        key={i}
                        className="border-b hover:bg-blue-50 transition duration-300"
                      >
                        <td className="p-4 font-semibold text-blue-950">
                          {subject.code}
                        </td>
                        <td className="p-4">{subject.name}</td>
                        <td className="p-4 font-bold">
                          {subject.marks === 0 ? "Pending" : subject.marks}
                        </td>
                        <td className="p-4">{subject.grade}</td>
                        <td className="p-4">
                          <Badge type={subject.result} />
                        </td>
                        <td className="p-4">
                          <AttemptBadge attempt={subject.attempt} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4">
                {sem.subjects.map((subject, i) => (
                  <div
                    key={i}
                    className="bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-md"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="font-bold text-blue-950">
                          {subject.name}
                        </h3>
                        <p className="text-gray-500 text-sm">
                          {subject.code}
                        </p>
                      </div>

                      <Badge type={subject.result} />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <SmallInfo label="Marks" value={subject.marks === 0 ? "Pending" : subject.marks} />
                      <SmallInfo label="Grade" value={subject.grade} />
                    </div>

                    <div className="mt-4">
                      <AttemptBadge attempt={subject.attempt} />
                    </div>
                  </div>
                ))}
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

function Badge({ type }) {
  const className =
    type === "Pass"
      ? "bg-green-100 text-green-700"
      : type === "Reattempt"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${className}`}>
      {type}
    </span>
  );
}

function AttemptBadge({ attempt }) {
  const className = attempt.includes("Reattempt")
    ? attempt.includes("Cleared")
      ? "bg-orange-100 text-orange-700"
      : "bg-red-100 text-red-700"
    : "bg-blue-100 text-blue-700";

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${className}`}>
      {attempt}
    </span>
  );
}

function SmallInfo({ label, value }) {
  return (
    <div className="bg-white p-3 rounded-xl border border-blue-100">
      <p className="text-xs text-gray-500">{label}</p>
      <h4 className="font-bold text-blue-950">{value}</h4>
    </div>
  );
}