import React from "react";

export default function CalendarModal({ booking, onClose }) {
  if (!booking) return null;

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatTime = (dateString) =>
    new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.max(
      1,
      Math.ceil((end - start) / (1000 * 60 * 60 * 24))
    );
  };

  const nights = calculateNights(booking.checkIn, booking.checkOut);

  const statusBadge =
    booking.status === "Checked-in"
      ? "bg-green-500/90"
      : booking.status === "Completed"
      ? "bg-gray-500/90"
      : "bg-blue-500/90";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95"
      >
        {/* ===== HEADER (STUNNING BUT COMPACT) ===== */}
        <div className="relative px-4 py-3 bg-gradient-to-r from-[#0A1B4D] to-[#1a3a6f] text-white">
          {/* Decorative glow */}
          <div className="absolute inset-0 bg-white/5"></div>

          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[11px] opacity-80 tracking-wide">
                ROOM BOOKING
              </p>
              <h2 className="text-lg font-bold leading-tight">
                {booking.roomNumber}
              </h2>
            </div>

          </div>
        </div>

        {/* ===== BODY ===== */}
        <div className="p-4 space-y-4">
          {/* CHECK IN / OUT */}
          <div className="grid grid-cols-2 gap-3">
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-500">Check-in</p>
              <p className="text-sm font-semibold text-[#0A1B4D]">
                {formatDate(booking.checkIn)}
              </p>
              <p className="text-xs text-gray-500">
                {formatTime(booking.checkIn)}
              </p>
            </div>

            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-500">Check-out</p>
              <p className="text-sm font-semibold text-[#0A1B4D]">
                {formatDate(booking.checkOut)}
              </p>
              <p className="text-xs text-gray-500">
                {formatTime(booking.checkOut)}
              </p>
            </div>
          </div>

          {/* DURATION + STATUS */}
          <div className="grid grid-cols-2 gap-3">
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-500">Duration</p>
              <p className="text-lg font-bold text-[#0A1B4D]">
                {nights}
                <span className="text-sm font-normal text-gray-500 ml-1">
                  {nights === 1 ? "night" : "nights"}
                </span>
              </p>
            </div>

            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-500">Status</p>
              <p className="text-sm font-semibold">{booking.status}</p>
            </div>
          </div>
        </div>

        {/* ===== FOOTER ===== */}
        <div className="px-4 py-3 border-t bg-gray-50 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm rounded-md border text-gray-600 hover:bg-gray-100 transition"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm rounded-md bg-[#0A1B4D] text-white hover:bg-[#091642] transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
