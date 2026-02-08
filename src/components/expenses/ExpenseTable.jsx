import { useState } from "react";

const ExpenseTable = ({ expenses, loading, onDelete }) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-16">
        <div className="flex flex-col items-center gap-3">
          <div className="text-5xl">⏳</div>
          <p className="text-gray-400 font-medium">Loading expenses...</p>
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-16">
        <div className="flex flex-col items-center gap-3">
          <div className="text-5xl">📭</div>
          <p className="text-gray-400 font-medium">No expenses found</p>
          <p className="text-gray-300 text-sm">Expenses will appear here once created</p>
        </div>
      </div>
    );
  }

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      onDelete(id);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
      {/* Table Header */}
      <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50 border-b border-gray-200">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-gray-700 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4 text-left">Title</th>
              <th className="px-6 py-4 text-left">Category</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-left">Amount</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
        </table>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <tbody className="divide-y divide-gray-100">
            {expenses.map((e) => (
              <tr
                key={e.id}
                onMouseEnter={() => setHoveredRow(e.id)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`transition-all duration-300 ${
                  hoveredRow === e.id
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 shadow-md"
                    : "hover:bg-gray-50"
                }`}
              >
                {/* Title */}
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-900 capitalize">
                    {e.title}
                  </span>
                </td>

                {/* Category */}
                <td className="px-6 py-4">
                  {e.category ? (
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-gray-700 text-white capitalize">
                      {e.category}
                    </span>
                  ) : (
                    <span className="text-sm text-gray-400">—</span>
                  )}
                </td>

                {/* Date */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-gray-900 text-sm">
                      {e.expense_date}
                    </span>
                    <span className="text-[11px] text-gray-500">
                      Expense date
                    </span>
                  </div>
                </td>

                {/* Amount */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-gray-900 text-sm">
                      ₹{Number(e.amount).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-red-600 font-medium">
                      spent
                    </span>
                  </div>
                </td>

                {/* Action */}
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center">
                    <ActionButton
                      onClick={() => handleDelete(e.id)}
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

export default ExpenseTable;