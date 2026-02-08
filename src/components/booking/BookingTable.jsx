import { useState, useMemo } from "react";
import { useAuth } from "../../hooks/useAuth";
import {
  ChevronLeft,
  ChevronRight,
  Trash2,
  LogOut,
  Edit2,
  Eye,
} from "lucide-react";

const ITEMS_PER_PAGE = 6;

export default function BookingTable({
  bookings = [],
  loading = false,
  parseAddOns,
  formatDate,
  onDelete,
  onCheckout,
  onStatusChange,
}) {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [selectedRows, setSelectedRows] = useState(new Set());

  const totalPages = Math.ceil(bookings.length / ITEMS_PER_PAGE);

  const paginatedBookings = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return bookings.slice(start, start + ITEMS_PER_PAGE);
  }, [bookings, page]);

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || "";
    if (statusLower === "checked-in")
      return "bg-green-100 text-green-700 border-green-300";
    if (statusLower === "checked-out")
      return "bg-blue-100 text-blue-700 border-blue-300";
    if (statusLower === "cancelled")
      return "bg-red-100 text-red-700 border-red-300";
    return "bg-yellow-100 text-yellow-700 border-yellow-300";
  };

  const getStatusIcon = (status) => {
    const statusLower = status?.toLowerCase() || "";
    if (statusLower === "checked-in") return "🟢";
    if (statusLower === "checked-out") return "🔵";
    if (statusLower === "cancelled") return "🔴";
    return "🟡";
  };

  const toggleRowSelection = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllRows = () => {
    if (selectedRows.size === paginatedBookings.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedBookings.map((b) => b.id)));
    }
  };

  /* ================= SKELETON ROWS ================= */
  const SkeletonRows = () =>
    Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
      <tr key={i} className="animate-pulse border-b border-gray-100">
        <td className="px-6 py-4">
          <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-8"></div>
        </td>
        {Array.from({ length: 6 }).map((__, j) => (
          <td key={j} className="px-6 py-4">
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-full"></div>
          </td>
        ))}
      </tr>
    ));

  return (
    <div className="space-y-6">
      {/* HEADER STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Bookings"
          value={bookings.length}
          color="blue"
          icon="📋"
        />
        <StatCard
          label="Checked In"
          value={
            bookings.filter((b) => b.status?.toLowerCase() === "checked-in")
              .length
          }
          color="green"
          icon="🟢"
        />
        <StatCard
          label="Pending"
          value={
            bookings.filter((b) => b.status?.toLowerCase() === "confirmed")
              .length
          }
          color="yellow"
          icon="🟡"
        />
        <StatCard
          label="Cancelled"
          value={
            bookings.filter((b) => b.status?.toLowerCase() === "cancelled")
              .length
          }
          color="red"
          icon="🔴"
        />
      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50 border-b border-gray-200">
          <table className="min-w-full text-sm table-fixed">
            <thead>
              <tr className="text-gray-700 text-xs font-bold uppercase tracking-wider">
                {/* <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.size === paginatedBookings.length && paginatedBookings.length > 0}
                    onChange={toggleAllRows}
                    className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  />
                </th> */}
                <th className="px-6 py-4 text-left w-[18%]">Booking ID</th>
                <th className="px-6 py-4 text-left w-[18%]">Customer</th>
                <th className="px-6 py-4 text-left w-[18%]">Room</th>
                <th className="px-6 py-4 text-left w-[16%]">Check-in</th>
                <th className="px-6 py-4 text-left w-[12%]">Price</th>
                <th className="px-6 py-4 text-center w-[10%]">Status</th>
                <th className="px-6 py-4 text-center w-[8%]">Actions</th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <SkeletonRows />
              ) : paginatedBookings.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-16">
                    <div className="flex flex-col items-center gap-3">
                      <div className="text-5xl">📭</div>
                      <p className="text-gray-400 font-medium">
                        No bookings found
                      </p>
                      <p className="text-gray-300 text-sm">
                        Start by creating your first booking
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedBookings.map((booking) => {
                  const isCheckedIn =
                    booking.status?.toLowerCase() === "checked-in";
                  const isCheckedOut =
                    booking.status?.toLowerCase() === "checked-out";
                  const isSelected = selectedRows.has(booking.id);

                  return (
                    <tr
                      key={booking.id}
                      onMouseEnter={() => setHoveredRow(booking.id)}
                      onMouseLeave={() => setHoveredRow(null)}
                      className={`transition-all duration-300 ${
                        hoveredRow === booking.id
                          ? "bg-gradient-to-r from-blue-50 to-purple-50 shadow-md"
                          : "hover:bg-gray-50"
                      } ${isSelected ? "bg-blue-50" : ""}`}
                    >
                      {/* Checkbox */}
                      {/* <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleRowSelection(booking.id)}
                          className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                        />
                      </td> */}

                      {/* Booking ID */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-gray-900 text-sm">
                            #{booking.booking_id}
                          </span>
                          <span className="text-[11px] text-gray-500">
                            by {booking.created_by_name}
                          </span>
                        </div>
                      </td>

                      {/* Customer */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                            {booking.customer_name?.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900 capitalize text-sm">
                              {booking.customer_name}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Room */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-semibold text-gray-900 text-sm">
                            Room {booking.room_number}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-gray-500 px-2 py-1 bg-gray-100 rounded">
                              {booking.room_category}
                            </span>
                            <span className="text-[11px] font-bold text-blue-600">
                              Adv: ₹{booking.advance_paid}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Check-in Date */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-gray-900 text-sm">
                            {formatDate(booking.check_in)}
                          </span>
                          <span className="text-[11px] text-gray-500">
                            Check-in
                          </span>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-gray-900 text-sm">
                            ₹{booking.price}
                          </span>
                          <span className="text-[11px] text-green-600 font-medium">
                            per night
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          <select
                            value={booking.status}
                            onChange={(e) =>
                              onStatusChange(booking.id, e.target.value)
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${getStatusColor(
                              booking.status,
                            )} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                          >
                            <option value="Checked-in">Checked-in</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {(isCheckedIn || isCheckedOut) && (
                            <ActionButton
                              onClick={() => onCheckout(booking)}
                              icon={<LogOut size={16} />}
                              tooltip="Checkout"
                              color="blue"
                            />
                          )}
                          <ActionButton
                            onClick={() => onDelete(booking.id)}
                            icon={<Trash2 size={16} />}
                            tooltip="Delete"
                            color="red"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center px-2">
          <p className="text-sm font-medium text-gray-600">
            Page <span className="font-bold text-blue-600">{page}</span> of{" "}
            <span className="font-bold text-blue-600">{totalPages}</span> •
            Showing{" "}
            <span className="font-bold">{paginatedBookings.length}</span> of{" "}
            <span className="font-bold">{bookings.length}</span> bookings
          </p>

          <div className="flex gap-3">
            <button
              disabled={page === 1 || loading}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-2 group"
            >
              <ChevronLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Prev
            </button>

            <button
              disabled={page === totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-2 group"
            >
              Next
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= STAT CARD COMPONENT ================= */
const StatCard = ({ label, value, color, icon }) => {
  const colorMap = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    yellow: "from-yellow-500 to-yellow-600",
    red: "from-red-500 to-red-600",
  };

  return (
    <div className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
      <div
        className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${colorMap[color]} opacity-10 rounded-full group-hover:scale-150 transition-transform duration-500`}
      ></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="text-3xl">{icon}</div>
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[color]} text-white flex items-center justify-center font-bold`}
          >
            +
          </div>
        </div>
        <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
        <p className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          {value}
        </p>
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
