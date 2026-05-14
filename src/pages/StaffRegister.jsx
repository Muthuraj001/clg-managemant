import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function StaffRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    staffId: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.staffId ||
      !form.email ||
      !form.mobile ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("All fields are mandatory");
      return;
    }

    if (form.mobile.length !== 10) {
      alert("Mobile number must be 10 digits");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Password and Confirm Password do not match");
      return;
    }

    console.log("Staff Register Data:", form);

    alert("Staff Registered Successfully");

    navigate("/login");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4 py-8"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20"
      >
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-2 text-center text-white">
          Staff Signup
        </h2>

        <p className="text-center text-gray-200 mb-6">
          Create your staff account
        </p>

        {/* Name */}
        <input
          type="text"
          placeholder="Staff Name"
          className="w-full p-3 border border-white/30 bg-white/90 mb-4 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        {/* Staff ID */}
        <input
          type="text"
          placeholder="Staff ID"
          className="w-full p-3 border border-white/30 bg-white/90 mb-4 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
          value={form.staffId}
          onChange={(e) =>
            setForm({ ...form, staffId: e.target.value })
          }
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-3 border border-white/30 bg-white/90 mb-4 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* Mobile */}
        <input
          type="tel"
          placeholder="Mobile Number"
          className="w-full p-3 border border-white/30 bg-white/90 mb-4 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
          value={form.mobile}
          onChange={(e) =>
            setForm({ ...form, mobile: e.target.value })
          }
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-white/30 bg-white/90 mb-4 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-3 border border-white/30 bg-white/90 mb-6 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
        />

        {/* Register Button */}
        <button
          type="submit"
          className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold p-3 rounded-xl shadow-lg transition duration-300"
        >
          Register Staff
        </button>

        {/* Bottom Buttons */}
        <div className="flex justify-between items-center mt-6 gap-4">
          <Link to="/" className="w-1/2">
            <button
              type="button"
              className="w-full border-2 border-white text-white font-semibold py-3 rounded-xl hover:bg-white hover:text-purple-900 transition duration-300 shadow-md"
            >
              ← Back
            </button>
          </Link>

          <Link to="/login" className="w-1/2">
            <button
              type="button"
              className="w-full bg-white text-purple-900 font-semibold py-3 rounded-xl hover:bg-purple-100 transition duration-300 shadow-lg"
            >
              Sign In
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}