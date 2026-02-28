import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

const Navbar = () => {
  const { state, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  const linkStyle =
    "px-4 py-2 rounded-lg text-gray-700 font-medium transition-all duration-300 hover:bg-blue-100 hover:text-blue-600";

  const activeStyle = "bg-blue-600 text-white";

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-blue-600 tracking-wide"
        >
          Event App
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Home
          </NavLink>

          {state?.token && (
            <>
              <NavLink
                to="/create"
                className={({ isActive }) =>
                  `${linkStyle} ${isActive ? activeStyle : ""}`
                }
              >
                Create
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `${linkStyle} ${isActive ? activeStyle : ""}`
                }
              >
                My Event
              </NavLink>
            </>
          )}

          {!state?.token ? (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${linkStyle} ${isActive ? activeStyle : ""}`
              }
            >
              Login
            </NavLink>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300 shadow-sm"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden text-3xl text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-2 bg-white shadow-inner">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `block ${linkStyle} ${isActive ? activeStyle : ""}`
            }
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          {state?.token && (
            <>
              <NavLink
                to="/create"
                className={({ isActive }) =>
                  `block ${linkStyle} ${isActive ? activeStyle : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                Create
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `block ${linkStyle} ${isActive ? activeStyle : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                My Events
              </NavLink>
            </>
          )}

          {!state?.token ? (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `block ${linkStyle} ${isActive ? activeStyle : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              Login
            </NavLink>
          ) : (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;