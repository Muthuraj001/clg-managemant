import { Link } from "react-router-dom";

export default function Home() {
  const news = [
    {
      id: 1,
      title: "Admission Open for 2026",
      date: "May 20, 2026",
      description:
        "Applications are now open for UG and PG courses. Students can register online through the admission portal.",
      tag: "Admission",
    },
    {
      id: 2,
      title: "Campus Placement Drive",
      date: "May 25, 2026",
      description:
        "Top IT companies will visit our campus for final year student recruitment.",
      tag: "Placement",
    },
    {
      id: 3,
      title: "National Level Technical Symposium",
      date: "June 02, 2026",
      description:
        "Department of Computer Science is conducting a technical symposium with coding, quiz and project expo.",
      tag: "Event",
    },
  ];

  const courses = [
    "Computer Science",
    "Information Technology",
    "Electronics",
    "Mechanical",
    "Civil",
    "Business Administration",
  ];

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero Section */}
      <section
        className="min-h-screen bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* Navbar */}
        <nav className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-4 p-5 md:px-10">
          <h1 className="text-3xl font-bold text-white">
            ABC College
          </h1>

          <div className="flex flex-wrap gap-3">
            <Link to="/login">
              <button className="bg-white text-blue-950 font-semibold px-5 py-2 rounded-xl shadow-lg hover:bg-blue-100 transition duration-300">
                Login
              </button>
            </Link>

            <Link to="/register">
              <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition duration-300">
                Register
              </button>
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[80vh] px-4">
          <div className="bg-white/10 backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-2xl max-w-4xl border border-white/20 animate-fadeIn">
            <span className="inline-block bg-yellow-400 text-black font-bold px-5 py-2 rounded-full mb-5">
              Admission Open 2026
            </span>

            <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Welcome to <br /> ABC College
            </h2>

            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Empowering future education through innovation, technology,
              research and excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-xl shadow-lg transition duration-300">
                  Apply Now
                </button>
              </Link>

              <a href="#news">
                <button className="bg-white/20 hover:bg-white/30 text-white border border-white/40 font-semibold px-8 py-3 rounded-xl transition duration-300">
                  View News
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Banner */}
      <section className="px-4 md:px-10 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 animate-slideUp">

          <div className="md:col-span-2">
            <p className="text-orange-500 font-bold mb-2">
              ADMISSION NOTICE
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
              Admissions are now open for the academic year 2026
            </h2>

            <p className="text-gray-600 mt-3">
              Students can apply for undergraduate and postgraduate programs.
              Limited seats available for selected departments.
            </p>
          </div>

          <div className="flex md:justify-end items-center">
            <Link to="/register" className="w-full md:w-auto">
              <button className="w-full md:w-auto bg-blue-950 hover:bg-blue-900 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transition duration-300">
                Start Admission
              </button>
            </Link>
          </div>

        </div>
      </section>

      {/* College News */}
      <section id="news" className="px-4 md:px-10 py-20">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10">
            <div>
              <p className="text-blue-700 font-bold mb-2">
                LATEST UPDATES
              </p>

              <h2 className="text-4xl md:text-5xl font-bold text-blue-950">
                College News
              </h2>

              <p className="text-gray-600 mt-3">
                Stay updated with admissions, exams, placements and campus events.
              </p>
            </div>

          
        
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-lg p-6 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-blue-100 text-blue-800 font-bold px-4 py-1 rounded-full text-sm">
                    {item.tag}
                  </span>

                  <span className="text-sm text-gray-500">
                    {item.date}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-blue-950 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Courses */}
      <section className="px-4 md:px-10 pb-20">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10">

          <div className="mb-8">
            <p className="text-purple-700 font-bold mb-2">
              ACADEMIC PROGRAMS
            </p>

            <h2 className="text-4xl font-bold text-blue-950">
              Courses Offered
            </h2>

            <p className="text-gray-600 mt-3">
              Explore our major departments and programs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-slate-100 hover:bg-blue-950 hover:text-white transition duration-300 font-semibold shadow-sm"
              >
                {course}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Events + CTA */}
      <section className="px-4 md:px-10 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-blue-950 text-white rounded-3xl shadow-xl p-8">
            <p className="text-yellow-400 font-bold mb-2">
              UPCOMING EVENT
            </p>

            <h2 className="text-4xl font-bold mb-4">
              Tech Fest 2026
            </h2>

            <p className="text-blue-100 mb-6">
              Join coding competitions, project expos, paper presentations and
              technical workshops conducted by industry experts.
            </p>

            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-xl">
              View Event
            </button>
          </div>

          <div className="bg-gradient-to-br from-orange-400 to-yellow-400 rounded-3xl shadow-xl p-8">
            <p className="text-blue-950 font-bold mb-2">
              WHY CHOOSE US
            </p>

            <h2 className="text-4xl font-bold text-blue-950 mb-4">
              Learn. Build. Grow.
            </h2>

            <p className="text-blue-950/80 mb-6">
              Our college provides modern labs, experienced faculty,
              placement support and project-based learning.
            </p>

            <Link to="/register">
              <button className="bg-blue-950 hover:bg-blue-900 text-white font-semibold px-6 py-3 rounded-xl">
                Join Now
              </button>
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white px-4 md:px-10 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">ABC College</h2>
            <p className="text-blue-200 mt-2">
              Empowering Future Education
            </p>
          </div>

          <div className="text-blue-200">
            <p>Email: info@abccollege.edu</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
      </footer>

    </div>
  );
}