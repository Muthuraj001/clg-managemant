import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  // Login Type
  const [loginType, setLoginType] = useState("student");

  // Form Data
  const [form, setForm] = useState({
    login: "",
    password: "",
  });

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.login || !form.password) {
      alert("All fields are mandatory");
      return;
    }

    alert(
      `${loginType === "student" ? "Student" : "Staff"} Login Success`
    );

    if (loginType === "student") {
      navigate("/student-dashboard");
}   else {
      navigate("/staff-dashboard");
}
  
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20"
      >

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-2 text-center text-blue-900">
          College Login
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Student & Staff Portal
        </p>

        {/* Login Type Selector */}
        <div className="flex mb-6 bg-gray-200 rounded-xl overflow-hidden">

          {/* Student */}
          <button
            type="button"
            onClick={() => setLoginType("student")}
            className={`w-1/2 py-3 font-semibold transition duration-300 ${
              loginType === "student"
                ? "bg-blue-700 text-white"
                : "bg-transparent text-gray-700"
            }`}
          >
            🎓 Student
          </button>

          {/* Staff */}
          <button
            type="button"
            onClick={() => setLoginType("staff")}
            className={`w-1/2 py-3 font-semibold transition duration-300 ${
              loginType === "staff"
                ? "bg-purple-700 text-white"
                : "bg-transparent text-gray-700"
            }`}
          >
            👨‍🏫 Staff
          </button>

        </div>

        {/* Email or Mobile */}
        <input
          type="text"
          placeholder="Email or Mobile Number"
          className="w-full p-3 border border-gray-300 mb-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) =>
            setForm({ ...form, login: e.target.value })
          }
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-gray-300 mb-6 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {/* Login Button */}
        <button
          className={`w-full text-white p-3 rounded-xl font-semibold shadow-lg transition duration-300 ${
            loginType === "student"
              ? "bg-blue-700 hover:bg-blue-800"
              : "bg-purple-700 hover:bg-purple-800"
          }`}
        >
          {loginType === "student"
            ? "Student Login"
            : "Staff Login"}
        </button>

        {/* Register Links */}
        <div className="mt-6 text-center">

          {loginType === "student" ? (
            <Link
              to="/student-register"
              className="text-blue-700 font-semibold hover:underline"
            >
              New Student? Register Here
            </Link>
          ) : (
            <Link
              to="/staff-register"
              className="text-purple-700 font-semibold hover:underline"
            >
              New Staff? Register Here
            </Link>
          )}

        </div>

        {/* Bottom Buttons */}
        <div className="flex justify-between items-center mt-8 gap-4">

          {/* Back Button */}
          <Link to="/" className="w-1/2">
            <button
              type="button"
              className="w-full border-2 border-blue-900 text-blue-900 font-semibold py-3 rounded-xl hover:bg-blue-900 hover:text-white transition duration-300 shadow-md"
            >
              ← Back
            </button>
          </Link>

          {/* Register Button */}
          <Link
            to={
              loginType === "student"
                ? "/student-register"
                : "/staff-register"
            }
            className="w-1/2"
          >
            <button
              type="button"
              className={`w-full text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300 ${
                loginType === "student"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              Register
            </button>
          </Link>

        </div>

      </form>
    </div>
  );
}