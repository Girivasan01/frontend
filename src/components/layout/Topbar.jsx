import { useState, useRef, useEffect } from "react";
import { LogOut, ChevronDown, Key } from "lucide-react";
// import ChangePasswordModal from "./ChangePasswordModal";
import auth from "../../auth/axiosInstance";
import { useAuth } from "../../hooks/useAuth";

export default function Topbar() {
  const { user, setUser } = useAuth();
  const [open, setOpen] = useState(false);
  // const [showChangePassword, setShowChangePassword] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await auth.post("/auth/logout", {}, { withCredentials: true });
    setUser(null);
    window.location.replace("/login");
  };

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "U";

  const getRoleGradient = (role) => {
    const roleLower = role?.toLowerCase() || "";
    if (roleLower === "admin") return "from-purple-600 to-fuchsia-600";
    if (roleLower === "staff") return "from-blue-600 to-cyan-600";
    if (roleLower === "manager") return "from-orange-600 to-amber-600";
    return "from-gray-700 to-gray-900";
  };
  const isKitchen = user?.role === "kitchen";

  return (
    <div
      className={`
        fixed top-0 z-40
        ${isKitchen ? "w-full ml-0" : "ml-64 w-[calc(100%-16rem)]"}
        bg-white/90 backdrop-blur-xl
        border-b border-gray-200/50 shadow-lg
        py-4 px-8 flex justify-between items-center
      `}
    >
      {/* LEFT */}
      <div className="space-y-1">
        <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse shadow-lg shadow-green-500/50"></span>
          Welcome back
        </p>
        <div className="flex items-center gap-3">
          <h2
            className={`text-xl font-bold capitalize bg-gradient-to-r ${getRoleGradient(user?.role)} bg-clip-text text-transparent`}
          >
            {user?.role}
          </h2>
          <div className="w-1 h-6 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Webaac Hotel
          </h2>
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50/50 transition-all duration-300 group"
        >
          <span className="text-sm text-gray-700 font-semibold group-hover:text-gray-900 transition-colors">
            {user?.name}
          </span>

          <div className="relative">
            <div
              className={`bg-gradient-to-br ${getRoleGradient(user?.role)} text-white w-12 h-12 flex items-center justify-center rounded-2xl font-bold shadow-lg hover:shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
            >
              {initials}
            </div>
            {/* Online status indicator */}
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-2 border-white shadow-md"></div>
          </div>

          <ChevronDown
            size={20}
            className={`text-gray-600 transition-all duration-300 group-hover:text-gray-900 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute right-0 mt-3 w-64 bg-gradient-to-br from-[#0A1A2F] to-[#13294B] text-white rounded-2xl shadow-2xl overflow-hidden border border-white/10 animate-slideDown">
            {/* User info header */}
            <div className="px-5 py-4 bg-white/5 backdrop-blur-xl border-b border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getRoleGradient(user?.role)} flex items-center justify-center text-white font-bold shadow-lg`}
                >
                  {initials}
                </div>
                <div>
                  <p className="font-bold text-white">{user?.name}</p>
                  <p className="text-xs text-white/70 font-medium">
                    {user?.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Menu items */}
            <div className="py-2">
              {/* CHANGE PASSWORD – STAFF ONLY */}
              {/* {user?.role === "staff" && (
                <button
                  onClick={() => {
                    setShowChangePassword(true);
                    setOpen(false);
                  }}
                  className="flex items-center gap-3 px-5 py-3 text-sm 
                            hover:bg-white/10 transition-all w-full text-left group"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Key size={16} className="text-white" />
                  </div>
                  <span className="font-medium">Change Password</span>
                </button>
              )} */}

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-5 py-3 text-sm 
                          hover:bg-gradient-to-r hover:from-red-500/20 hover:to-pink-500/20 transition-all duration-300 group rounded-xl mx-2 mt-1"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-300">
                  <LogOut size={16} className="text-white" />
                </div>
                <span className="font-semibold">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* <ChangePasswordModal
        open={showChangePassword}
        onClose={() => setShowChangePassword(false)}
      /> */}

      {/* Animation styles */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
