import StaffSidebar from "../components/StaffSidebar";

export default function StaffProfile() {
  const staff = {
    name: "Dr. Priya Raman",
    staffId: "STF-CSE-102",
    designation: "Assistant Professor",
    department: "Computer Science",
    qualification: "M.Tech, Ph.D",
    experience: "8 Years",
    email: "priya.raman@college.edu",
    mobile: "9876543210",
    dob: "18 March 1988",
    gender: "Female",
    address: "Chennai, Tamil Nadu",
    joiningYear: "2018",
    profilePic:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
  };

  const assignedClasses = [
    {
      className: "CSE-A",
      subject: "Web Development",
      semester: "Semester 5",
      room: "Lab 3",
    },
    {
      className: "CSE-B",
      subject: "Database Management",
      semester: "Semester 4",
      room: "Room 204",
    },
    {
      className: "IT-A",
      subject: "Operating Systems",
      semester: "Semester 5",
      room: "Room 301",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-indigo-100">
      <StaffSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <h1 className="text-3xl md:text-5xl font-bold text-purple-950">
            Staff Profile
          </h1>
          <p className="text-gray-500 mt-2">
            View staff personal, academic and department information.
          </p>
        </section>

        {/* Profile Layout */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 text-center animate-fadeIn">
            <div className="relative w-40 h-40 mx-auto mb-6">
              <img
                src={staff.profilePic}
                alt="Staff Profile"
                className="w-40 h-40 rounded-full object-cover border-4 border-purple-700 shadow-xl"
              />

              <span className="absolute bottom-3 right-3 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></span>
            </div>

            <h2 className="text-3xl font-bold text-purple-950">
              {staff.name}
            </h2>

            <p className="text-gray-500 mt-1">
              {staff.staffId}
            </p>

            <div className="mt-5 bg-purple-50 rounded-2xl p-4">
              <p className="text-sm text-gray-500">Designation</p>
              <h3 className="text-xl font-bold text-purple-800">
                {staff.designation}
              </h3>
            </div>

            <button className="mt-6 w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300">
              Edit Profile
            </button>
          </div>

          {/* Details */}
          <div className="xl:col-span-2 space-y-8">
            {/* Professional Details */}
            <DetailSection title="Professional Details">
              <InfoCard label="Staff ID" value={staff.staffId} />
              <InfoCard label="Department" value={staff.department} />
              <InfoCard label="Designation" value={staff.designation} />
              <InfoCard label="Qualification" value={staff.qualification} />
              <InfoCard label="Experience" value={staff.experience} />
              <InfoCard label="Joining Year" value={staff.joiningYear} />
            </DetailSection>

            {/* Personal Details */}
            <DetailSection title="Personal Details">
              <InfoCard label="Date of Birth" value={staff.dob} />
              <InfoCard label="Gender" value={staff.gender} />
              <InfoCard label="Address" value={staff.address} />
            </DetailSection>

            {/* Contact Details */}
            <DetailSection title="Contact Details">
              <InfoCard label="Email" value={staff.email} />
              <InfoCard label="Mobile" value={staff.mobile} />
            </DetailSection>
          </div>
        </section>

        {/* Assigned Classes */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 mt-8 animate-slideUp">
          <h2 className="text-2xl md:text-3xl font-bold text-purple-950 mb-6">
            Assigned Classes
          </h2>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-purple-950 text-white">
                  <th className="p-4 text-left rounded-l-xl">Class</th>
                  <th className="p-4 text-left">Subject</th>
                  <th className="p-4 text-left">Semester</th>
                  <th className="p-4 text-left rounded-r-xl">Room</th>
                </tr>
              </thead>

              <tbody>
                {assignedClasses.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-purple-50 transition duration-300"
                  >
                    <td className="p-4 font-semibold text-purple-950">
                      {item.className}
                    </td>
                    <td className="p-4">{item.subject}</td>
                    <td className="p-4">{item.semester}</td>
                    <td className="p-4">{item.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {assignedClasses.map((item, index) => (
              <div
                key={index}
                className="bg-purple-50 p-5 rounded-2xl border border-purple-100 shadow-md"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-purple-950">
                    {item.className}
                  </h3>

                  <span className="bg-purple-700 text-white px-3 py-1 rounded-full text-sm">
                    {item.room}
                  </span>
                </div>

                <p className="font-semibold text-gray-700">
                  {item.subject}
                </p>

                <p className="text-gray-500 text-sm">
                  {item.semester}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-slideUp">
      <h2 className="text-2xl font-bold text-purple-950 mb-6">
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
    <div className="bg-purple-50 hover:bg-purple-100 p-5 rounded-2xl transition duration-300 border border-purple-100">
      <p className="text-sm text-gray-500 mb-1">
        {label}
      </p>

      <h3 className="text-lg font-bold text-purple-950">
        {value}
      </h3>
    </div>
  );
}