import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')",
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Navbar */}
      <div className="relative z-10 flex justify-between items-center p-5">

        <h1 className="text-3xl font-bold text-white">
           ABC College
        </h1>

        <div className="flex gap-4">

          {/* Login Button */}
          <Link to="/login">
            <button className="bg-white text-blue-900 font-semibold px-5 py-2 rounded-xl shadow-lg hover:bg-blue-100 transition duration-300">
              Login
            </button>
          </Link>

          {/* Register Button */}
          <Link to="/register">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition duration-300">
              Register
            </button>
          </Link>

        </div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[85vh] px-4">

        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl max-w-3xl">

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Welcome to <br /> ABC College
          </h2>

          <p className="text-xl text-gray-200 mb-8">
            Empowering Future Education Through Innovation,
            Technology & Excellence.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">


          </div>

        </div>

      </div>
    </div>
  );
}