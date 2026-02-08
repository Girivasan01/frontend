import { useEffect, useState } from "react";
import auth from "../../auth/axiosInstance";

export default function StaffList({ refreshKey, onDelete }) {
  const [staffs, setStaffs] = useState([]);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    auth.get("/staff").then((res) => setStaffs(res.data));
  }, [refreshKey]);

  const togglePasswordVisibility = (staffId) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [staffId]: !prev[staffId],
    }));
  };

  const copyToClipboard = (text, staffId) => {
    navigator.clipboard.writeText(text);
    setCopiedId(staffId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (staffId) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      if (onDelete) {
        onDelete(staffId);
      }
    }
  };

  if (staffs.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-16">
        <div className="flex flex-col items-center gap-3">
          <div className="text-5xl">👥</div>
          <p className="text-gray-400 font-medium">No staff members found</p>
          <p className="text-gray-300 text-sm">Add staff members to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
      {/* Table Header */}
      <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50 border-b border-gray-200">
        <table className="min-w-full text-sm table-fixed">
          <thead>
            <tr className="text-gray-700 text-xs font-bold uppercase tracking-wider">
              <th className="w-[250px] px-6 py-4 text-left">Name</th>
              <th className="w-[250px] px-6 py-4 text-left">Email</th>
              <th className="w-[180px] px-6 py-4 text-left">Phone</th>
              <th className="w-[150px] px-6 py-4 text-center">Status</th>
              <th className="w-[100px] px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
        </table>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm table-fixed">
          <tbody className="divide-y divide-gray-100">
            {staffs.map((s) => (
              <tr
                key={s.id}
                onMouseEnter={() => setHoveredRow(s.id)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`transition-all duration-300 ${hoveredRow === s.id
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 shadow-md"
                  : "hover:bg-gray-50"
                  }`}
              >
                {/* Name */}
                <td className="w-[250px] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                      {s.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900 capitalize text-sm">
                        {s.name}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Email */}
                <td className="w-[250px] px-6 py-4">
                  <span className="text-sm text-gray-700">
                    {s.email || "—"}
                  </span>
                </td>

                {/* Phone */}
                <td className="w-[180px] px-6 py-4">
                  <span className="text-sm text-gray-700">
                    {s.phone || "—"}
                  </span>
                </td>

                {/* Status */}
                <td className="w-[150px] px-6 py-4">
                  <div className="flex justify-center">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold capitalize ${s.status === "active"
                        ? "bg-green-100 text-green-700 border border-green-300"
                        : "bg-gray-100 text-gray-700 border border-gray-300"
                        }`}
                    >
                      {s.status === "active" && "🟢 "}
                      {s.status === "inactive" && "⚫ "}
                      {s.status}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td className="w-[100px] px-6 py-4">
                  <div className="flex items-center justify-center">
                    <ActionButton
                      onClick={() => handleDelete(s.id)}
                      icon={
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      }
                      tooltip="Delete"
                      color="red"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= ACTION BUTTON COMPONENT ================= */
const ActionButton = ({ onClick, icon, tooltip, color }) => {
  const colorMap = {
    blue: "bg-blue-100 text-blue-600 hover:bg-blue-200",
    red: "bg-red-100 text-red-600 hover:bg-red-200",
  };

  return (
    <button
      onClick={onClick}
      title={tooltip}
      className={`p-2 rounded-lg transition-all duration-200 transform hover:scale-110 group relative ${colorMap[color]}`}
    >
      {icon}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {tooltip}
      </div>
    </button>
  );
};