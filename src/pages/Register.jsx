import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Register Card */}
      <div className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 w-full max-w-4xl text-center">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          Create Your College Account
        </h1>

        <p className="text-gray-200 text-lg mb-10">
          Choose your account type to continue registration
        </p>

        {/* Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Student Register */}
          <Link to="/student-register">
            <div className="bg-white/90 hover:bg-white rounded-3xl p-8 shadow-xl transition duration-300 hover:-translate-y-2 cursor-pointer border border-white/40">

              <div className="text-6xl mb-4">
                🎓
              </div>

              <h2 className="text-3xl font-bold text-blue-900 mb-3">
                Student Register
              </h2>

              <p className="text-gray-600 mb-6">
                Register using student name, roll number, email and mobile number.
              </p>

              <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg">
                Continue as Student
              </button>

            </div>
          </Link>

          {/* Staff Register */}
          <Link to="/staff-register">
            <div className="bg-white/90 hover:bg-white rounded-3xl p-8 shadow-xl transition duration-300 hover:-translate-y-2 cursor-pointer border border-white/40">

              <div className="text-6xl mb-4">
                👨‍🏫
              </div>

              <h2 className="text-3xl font-bold text-purple-900 mb-3">
                Staff Register
              </h2>

              <p className="text-gray-600 mb-6">
                Register using staff name, staff ID, email and mobile number.
              </p>

              <button className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg">
                Continue as Staff
              </button>

            </div>
          </Link>

        </div>

        {/* Bottom Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mt-10">

          <Link to="/">
            <button
              type="button"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white hover:text-blue-900 transition duration-300 shadow-md"
            >
              ← Back Home
            </button>
          </Link>

          <Link to="/login">
            <button
              type="button"
              className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-xl hover:bg-blue-100 transition duration-300 shadow-lg"
            >
              Already have account? Sign In
            </button>
          </Link>

        </div>

      </div>
    </div>
  );
}