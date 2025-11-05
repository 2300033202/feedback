import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaRegFileAlt, FaUserShield, FaCog } from "react-icons/fa";

const AdminBottomNav = () => (
  <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 w-full max-w-2xl mx-auto z-50 px-2">
    <div className="flex flex-wrap justify-center gap-6">
      {[
        { to: "/admin", icon: <FaHome />, label: "Dashboard", bg: "from-orange-400 to-pink-500" },
        { to: "/admin/complaints", icon: <FaRegFileAlt />, label: "Complaints", bg: "from-pink-400 to-blue-500" },
        { to: "/admin/users", icon: <FaUserShield />, label: "Users", bg: "from-green-400 to-cyan-500" },
        { to: "/admin/settings", icon: <FaCog />, label: "Settings", bg: "from-purple-500 to-yellow-500" },
      ].map(({ to, icon, label, bg }) => (
        <Link
          key={label}
          to={to}
          className={`flex flex-col items-center justify-center w-[95px] h-[48px] text-sm font-semibold text-white rounded-2xl shadow-lg transition-transform hover:scale-105 bg-gradient-to-br ${bg}`}
        >
          {icon}
          <span className="text-xs mt-0.5">{label}</span>
        </Link>
      ))}
    </div>
  </nav>
);

export default AdminBottomNav;
