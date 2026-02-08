import { useState } from "react";

const formatBillDate = (dateStr) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const BillingTable = ({ billings = [], onOpen, onDelete, rowGstStatus = {}, onGstStatusChange }) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  // Validation
  if (!onOpen || typeof onOpen !== "function") {
    console.error("BillingTable: onOpen prop is required and must be a function");
    return null;
  }

  if (!billings || billings.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-16">
        <div className="flex flex-col items-center gap-3">
          <div className="text-5xl">📭</div>
          <p className="text-gray-400 font-medium">No bills found</p>
          <p className="text-gray-300 text-sm">Bills will appear here once created</p>
        </div>
      </div>
    );
  }

  if (!onDelete || typeof onDelete !== "function") {
    console.error("BillingTable: onDelete prop is required");
  }


  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto overflow-y-hidden">
        <table className="min-w-full text-sm divide-y divide-gray-200">
          {/* Table Header */}
          <thead className="bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50">
            <tr className="text-gray-700 text-xs font-bold uppercase tracking-wider">
              <th className="px-4 py-4 text-left w-[8%]">ID</th>
              <th className="px-4 py-4 text-left w-[12%]">Booking ID</th>
              <th className="px-4 py-4 text-left w-[15%]">Customer</th>
              <th className="px-4 py-4 text-left w-[10%]">Room</th>
              <th className="px-4 py-4 text-left w-[10%]">Date</th>
              <th className="px-4 py-4 text-left w-[10%]">Advance</th>
              <th className="px-4 py-4 text-left w-[10%]">Billed By</th>
              <th className="px-4 py-4 text-left w-[10%]">Total</th>
              <th className="px-4 py-4 text-left w-[12%]">GST Type</th>
              <th className="px-4 py-4 text-center w-[3%]">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="bg-white divide-y divide-gray-100">
            {billings.map((b) => (
              <tr
                key={b.bill_id}
                onMouseEnter={() => setHoveredRow(b.bill_id)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`transition-all duration-300 ${hoveredRow === b.bill_id
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 shadow-md"
                  : "hover:bg-gray-50"
                  }`}
              >
                {/* Bill ID */}
                <td className="px-4 py-4">
                  <span className="font-bold text-gray-900">
                    #{b.bill_id}
                  </span>
                </td>

                {/* Booking ID */}
                <td className="px-4 py-4">
                  <span className="font-medium text-gray-900">
                    {b.booking_id}
                  </span>
                </td>

                {/* Customer */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {b.customer_name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-900 capitalize truncate max-w-[100px]">
                      {b.customer_name}
                    </span>
                  </div>
                </td>

                {/* Room */}
                <td className="px-4 py-4 text-nowrap">
                  <span className="font-semibold text-gray-900">
                    Room {b.room_id}
                  </span>
                </td>

                {/* Date */}
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">
                      {formatBillDate(b.created_at)}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      Created
                    </span>
                  </div>
                </td>

                {/* Advance */}
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900">
                      ₹{Number(b.advance_paid || 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-green-600 font-medium">
                      paid
                    </span>
                  </div>
                </td>

                {/* Billed By */}
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className="text-gray-900 font-medium truncate max-w-[80px]">
                      {b.billed_by_name || "—"}
                    </span>
                    {b.billed_by_role === "staff" && (
                      <span className="text-[10px] text-gray-500 px-1 py-0.5 bg-gray-100 rounded w-fit">
                        Staff
                      </span>
                    )}
                  </div>
                </td>

                {/* Total */}
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900">
                      ₹{Number(b.total_amount || 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-blue-600 font-medium">
                      total
                    </span>
                  </div>
                </td>

                {/* GST Type */}
                <td className="px-4 py-4">
                  <select
                    value={rowGstStatus[b.bill_id] || "With GST"}
                    onChange={(e) => onGstStatusChange(b.bill_id, e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5 outline-none transition-all hover:border-blue-400"
                  >
                    <option value="With GST">With GST</option>
                    <option value="Without GST">Without GST</option>
                  </select>
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <ActionButton
                      onClick={() => {
                        console.log("Generate bill clicked for:", b.bill_id);
                        onOpen(b, rowGstStatus[b.bill_id] || "With GST");
                      }}
                      icon={
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      }
                      tooltip="Generate Bill"
                      color="blue"
                    />
                    {(rowGstStatus[b.bill_id] === "Without GST") && (
                      <ActionButton
                        onClick={() => {
                          if (!window.confirm(`Delete bill #${b.bill_id}?`)) return;
                          onDelete(b.bill_id);
                        }}
                        icon={
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        }
                        tooltip="Delete Bill"
                        color="red"
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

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

export default BillingTable;