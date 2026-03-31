import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    getCartCount,
    axios,
  } = useAppContext();

  // 🔐 Logout
  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        toast.success(data.message);
        setUser(null);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ❌ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 📱 Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // ✅ NAV ITEMS
  const navItems = [
    { label: "About", path: "/about" },
    { label: "Mission", path: "/mission" },
    { label: "How It Works", path: "/how-it-works" },
    { label: "For Artisans", path: "/for-artisans" },
    { label: "Sustainability", path: "/sustainability" },
    { label: "All Products", path: "/products" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#c4a484]/20 bg-[rgba(32,25,20,0.85)] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">

        {/* 🔰 Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c4a484]/40 bg-[#c4a484]/10 text-sm font-semibold tracking-widest text-[#c4a484]">
            OPM
          </span>
          <div>
            <p className="text-white font-semibold text-lg">One Planet Market</p>
            <p className="text-xs text-[#c4a484] uppercase tracking-widest">
              Ethical marketplace
            </p>
          </div>
        </NavLink>

        {/* 🖥 Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`text-sm transition ${
                  isActive
                    ? "text-[#c4a484]"
                    : "text-white/80 hover:text-[#e6c7a1]"
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}

          {user && (
            <NavLink
              to="/eco-journey"
              className="text-[#c4a484] font-medium"
            >
              Eco Journey
            </NavLink>
          )}
        </nav>

        {/* 🧾 Right Section */}
        <div className="flex items-center gap-4">

          {/* 🛒 Cart */}
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer"
          >
            <img
              src={assets.nav_cart_icon}
              className="w-6 brightness-0 invert hover:scale-110 transition"
            />
            <span className="absolute -top-2 -right-2 text-xs bg-[#c4a484] text-black w-5 h-5 flex items-center justify-center rounded-full">
              {getCartCount()}
            </span>
          </div>

          {/* 🧑‍🌾 Producer CTA */}
          <NavLink
            to="/producerform"
            className="hidden md:block px-4 py-2 bg-[#c47a4a] hover:bg-[#a8643b] text-white rounded-full text-sm transition"
          >
            Join as Producer
          </NavLink>

          {/* 🔐 Auth */}
          {!user ? (
            <button
              onClick={() => setShowUserLogin(true)}
              className="px-4 py-2 bg-[#c47a4a] hover:bg-[#a8643b] text-white rounded-full text-sm transition"
            >
              Login
            </button>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <img
                onClick={() => setProfileDropdownOpen((prev) => !prev)}
                src={assets.profile_icon}
                className="w-9 h-9 rounded-full cursor-pointer"
              />

              {profileDropdownOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="px-4 py-2 border-b">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>

                  <button
                    onClick={() => navigate("/eco-journey")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    My Account
                  </button>

                  <button
                    onClick={() => navigate("/my-orders")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Orders
                  </button>

                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 📱 Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`h-0.5 w-6 bg-white ${menuOpen && "rotate-45 translate-y-1.5"}`} />
            <span className={`h-0.5 w-6 bg-white ${menuOpen && "opacity-0"}`} />
            <span className={`h-0.5 w-6 bg-white ${menuOpen && "-rotate-45 -translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      {/* 📱 Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1f1a17] backdrop-blur-lg p-4 space-y-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="block text-white/80 hover:text-[#e6c7a1]"
            >
              {item.label}
            </NavLink>
          ))}

          <NavLink to="/producerform" className="block text-[#c4a484]">
            Join as Producer
          </NavLink>

          {user && (
            <NavLink to="/eco-journey" className="block text-[#c4a484]">
              Eco Journey
            </NavLink>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;