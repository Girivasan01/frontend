import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";

export default function Login() {
  const { login, error, loading } = useLogin();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Invalid email format";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Minimum 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const res = await login(email, password);
    if (!res?.user) return;
    navigate(res.user.role === "kitchen" ? "/kitchen" : "/", { replace: true });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gray-50">
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-left { animation: slideInLeft 0.7s ease-out; }
        .animate-slide-right { animation: slideInRight 0.7s ease-out; }
        .animate-fade-in { animation: fadeIn 0.5s ease-out; }
        .input-focus:focus-within { box-shadow: 0 0 0 3px rgba(232, 200, 120, 0.1); }
      `}</style>

      {/* LEFT BRAND PANEL - Premium */}
      <div className="hidden md:flex flex-col justify-between px-16 py-14 bg-gradient-to-br from-[#0A1A2F] via-[#0F2340] to-[#0A1A2F] text-white overflow-hidden relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#E8C878]/10 to-transparent rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#E8C878]/5 to-transparent rounded-full blur-3xl -ml-36 -mb-36"></div>

        <div className="relative z-10">
          <div className="animate-slide-left">
            <h1 className="text-5xl font-bold mb-2">
              Webaac<span className="text-[#E8C878]">Solutions</span>
            </h1>
            <p className="text-sm text-gray-400 font-light">
              Hotel Management System
            </p>
          </div>

          <div className="mt-20 space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            {[
              { icon: "📊", title: "Real-time Dashboard", desc: "Live analytics & reporting" },
              { icon: "🛂", title: "Booking Management", desc: "Seamless reservation handling" },
              { icon: "🔐", title: "Enterprise Security", desc: "Role-based access control" }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-gray-500">
          <p className="font-light">© 2026 Webaac Solutions. All rights reserved.</p>
          <p className="mt-2 text-gray-600">Enterprise-Grade Hotel Management</p>
        </div>
      </div>

      {/* RIGHT LOGIN PANEL - Clean Professional */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-slide-right">

          {/* HEADER */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-gray-600 mt-2 font-light">
              Sign in to your Webaac Hotel account
            </p>
          </div>

          {/* CARD */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 p-8 space-y-6">

            {/* EMAIL INPUT */}
            <div className="input-focus space-y-2 transition-all duration-300">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-medium placeholder-gray-400 focus:outline-none transition-all duration-200 ${
                  errors.email
                    ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-300 bg-gray-50/50 focus:border-[#E8C878] focus:bg-white focus:ring-2 focus:ring-[#E8C878]/20"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                  <span>✕</span> {errors.email}
                </p>
              )}
            </div>

            {/* PASSWORD INPUT */}
            <div className="input-focus space-y-2 transition-all duration-300">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 pr-12 rounded-lg border-2 text-sm font-medium placeholder-gray-400 focus:outline-none transition-all duration-200 ${
                    errors.password
                      ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 bg-gray-50/50 focus:border-[#E8C878] focus:bg-white focus:ring-2 focus:ring-[#E8C878]/20"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                  <span>✕</span> {errors.password}
                </p>
              )}
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="flex gap-3 p-4 bg-red-50/80 border border-red-300/50 rounded-lg">
                <span className="text-red-600 flex-shrink-0">⚠</span>
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            )}

            {/* SIGN IN BUTTON */}
            <button
              type="submit"
              onClick={submit}
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg font-semibold text-white uppercase text-xs tracking-wider bg-gradient-to-r from-[#E8C878] to-[#D4A574] hover:shadow-lg hover:from-[#E8C878]/95 hover:to-[#D4A574]/95 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>

            {/* SECURITY NOTE */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <CheckCircle2 size={14} className="text-green-600" />
              <p className="text-xs text-gray-600 font-medium">
                Enterprise-grade encryption
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <p className="text-center text-xs text-gray-600 mt-6 font-light">
            Authorized personnel only
          </p>
        </div>
      </div>
    </div>
  );
}