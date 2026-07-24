import { NavLink } from "react-router-dom";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-cyan-400 font-semibold"
        : "text-gray-300 hover:text-cyan-400"
    }`;

  return (
    <nav className="bg-slate-800 border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

        {/* Logo / Brand */}

        <NavLink
          to="/"
          className="flex items-center gap-2"
        >
          <span className="text-2xl">
            📡
          </span>

          <span className="text-xl font-bold text-cyan-400">
            RF Fault Detection
          </span>
        </NavLink>

        {/* Navigation Links */}

        <div className="flex items-center gap-7 text-base">

          <NavLink
            to="/"
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={navLinkClass}
          >
            About
          </NavLink>

          <NavLink
            to="/manual"
            className={navLinkClass}
          >
            Manual Prediction
          </NavLink>

          <NavLink
            to="/csv"
            className={navLinkClass}
          >
            CSV Prediction
          </NavLink>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;