import StudentSidebar from "../components/StudentSidebar";

export default function StudentProfile() {
  const student = {
    name: "Rahul Kumar",
    rollNo: "CS2026-045",
    department: "Computer Science",
    semester: "5th Semester",
    email: "rahul@student.com",
    mobile: "9876543210",
    dob: "12 May 2004",
    gender: "Male",
    address: "Chennai, Tamil Nadu",
    admissionYear: "2023",
    bloodGroup: "O+",
    profilePic:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a]">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 text-white md:ml-64">
        {/* Top Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-8 md:p-10 shadow-2xl mb-8 animate-slideDown">
          <div className="absolute -top-20 -right-20 w-72 h-20 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-20 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <p className="text-blue-100 font-medium mb-2">
              Student Information Portal
            </p>

            <h1 className="text-4xl md:text-6xl font-bold">
              Student Profile
            </h1>

            <p className="text-blue-100 mt-3 max-w-2xl">
              Manage and view your academic, personal and contact details from one place.
            </p>
          </div>
        </section>

        {/* Profile Layout */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Left Profile Card */}
          <div className="xl:col-span-4">
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl text-center hover:-translate-y-2 transition duration-300 animate-fadeIn">
              <div className="relative w-40 h-50 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 blur-md"></div>

                <img
                  src={student.profilePic}
                  alt="Student Profile"
                  className="relative w-45 h-55 rounded-full object-cover border-8 border-white shadow-2xl"
                />

                <span className="absolute bottom-1 right-3 w-6 h-6 bg-green-300 border-4 border-[#0f172a] rounded-full"></span>
              </div>

              <h2 className="text-3xl font-bold">
                {student.name}
              </h2>

              <p className="text-blue-200 mt-2">
                {student.rollNo}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <MiniStat title="Semester" value={student.semester} />
                <MiniStat title="Blood" value={student.bloodGroup} />
              </div>
            </div>
          </div>

          {/* Right Details */}
          <div className="xl:col-span-8 space-y-8">
            {/* Academic */}
            <DetailSection title="Academic Details">
              <InfoCard label="Roll Number" value={student.rollNo} />
              <InfoCard label="Department" value={student.department} />
              <InfoCard label="Semester" value={student.semester} />
              <InfoCard label="Admission Year" value={student.admissionYear} />
            </DetailSection>

            {/* Personal */}
            <DetailSection title="Personal Details">
              <InfoCard label="Date of Birth" value={student.dob} />
              <InfoCard label="Gender" value={student.gender} />
              <InfoCard label="Blood Group" value={student.bloodGroup} />
              <InfoCard label="Address" value={student.address} />
            </DetailSection>

            {/* Contact */}
            <DetailSection title="Contact Details">
              <InfoCard label="Email" value={student.email} />
              <InfoCard label="Mobile" value={student.mobile} />
            </DetailSection>
          </div>
        </section>
      </main>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl animate-slideUp">
      <h2 className="text-2xl font-bold mb-6 text-cyan-300">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {children}
      </div>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-slate-900/70 hover:bg-slate-800/90 border border-white/10 p-5 rounded-2xl transition duration-300 hover:-translate-y-1">
      <p className="text-sm text-slate-400 mb-1">
        {label}
      </p>

      <h3 className="text-lg font-bold text-white">
        {value}
      </h3>
    </div>
  );
}

function MiniStat({ title, value }) {
  return (
    <div className="bg-slate-900/70 border border-white/10 rounded-2xl p-4">
      <p className="text-xs text-slate-400">
        {title}
      </p>

      <h3 className="text-lg font-bold text-white mt-1">
        {value}
      </h3>
    </div>
  );
}