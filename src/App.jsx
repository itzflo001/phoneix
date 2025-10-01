import { FaBars } from "react-icons/fa"; // Removed unused icons
import hotelBg from "./assets/background.jpg"; // Import the image
export default function App() {
  return (
    <div className="font-sans">
      {/* ================= NAVBAR ================= */}
      <header className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-transparent z-20">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center font-bold text-black">
            P
          </div>
          <h1 className="font-bold text-lg text-white">Phoenix</h1>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 text-white font-medium">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">About Us</a>
          <a href="#" className="hover:text-blue-600">Rooms</a>
          <a href="#" className="hover:text-blue-600">Amenities</a>
          <a href="#" className="hover:text-blue-600">Gallery</a>
        </nav>

        {/* Place Booking Button */}
        <button className="hidden md:block bg-sky-200 px-4 py-2 rounded-lg shadow-md">
          Place Booking
        </button>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-white text-2xl cursor-pointer">
          <FaBars />
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${hotelBg})`, // Use the imported image
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        <div className="relative container mx-auto flex flex-col md:flex-row justify-between items-start h-full px-6 pt-32">
          {/* Left Content */}
          <div className="text-white max-w-lg">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Welcome To <br /> Phoenix Royal Hotel
            </h2>
            <p className="mb-6 text-lg">
              Experience unparalleled comfort and exceptional service, home away
              from home. Step into a world of elegance and exceptional service.
            </p>
            <div className="space-x-4">
              <button className="bg-sky-200 text-black px-6 py-2 rounded-md shadow-md">
                Sign Up
              </button>
              <button className="bg-white text-black px-6 py-2 rounded-md shadow-md">
                Login
              </button>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-sky-900 bg-opacity-90 text-white rounded-xl shadow-lg p-6 w-full md:w-96 mt-10 md:mt-0">
            <h3 className="text-xl font-bold mb-2">Online Booking</h3>
            <p className="text-sm mb-4">
              Book with confidence! Our hotel features advanced security
              measures and a 24/7 front desk to ensure your peace of mind.
            </p>

            <form className="space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-3 py-2 rounded-md text-black"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 rounded-md text-black"
                required
              />
              <input
                type="text"
                placeholder="Mobile"
                className="w-full px-3 py-2 rounded-md text-black"
                required
              />

              <div className="flex space-x-2">
                <input
                  type="date"
                  className="w-1/2 px-3 py-2 rounded-md text-black"
                  required
                />
                <input
                  type="date"
                  className="w-1/2 px-3 py-2 rounded-md text-black"
                  required
                />
              </div>

              <select className="w-full px-3 py-2 rounded-md text-black" required>
                <option value="">Room</option>
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="suite">Suite</option>
              </select>

              <button className="w-full bg-sky-200 text-black font-semibold py-2 rounded-md">
                Book Now
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-sky-900 text-white py-10 mt-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Phoenix Royal Hotel</h2>
            <p>
              Experience comfort and elegance like never before. Your perfect
              getaway starts here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-sky-300">About Us</a></li>
              <li><a href="#" className="hover:text-sky-300">Rooms</a></li>
              <li><a href="#" className="hover:text-sky-300">Amenities</a></li>
              <li><a href="#" className="hover:text-sky-300">Gallery</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}