export default function RoomDayModal({ data, onClose }) {
  const { room, booking, date, status } = data;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <h3 className="text-lg font-semibold mb-4">
          Room {room.room_number} – {date}
        </h3>

        <p className="mb-2">
          <strong>Status:</strong>{" "}
          <span
            className={
              status === "Booked" ? "text-red-600" : "text-green-600"
            }
          >
            {status}
          </span>
        </p>

        {booking ? (
          <>
            <p><strong>Check-in:</strong> {booking.check_in}</p>
            <p><strong>Check-out:</strong> {booking.check_out || "—"}</p>
            <p><strong>Booking ID:</strong> {booking.booking_id}</p>
          </>
        ) : (
          <p className="text-sm text-gray-500 mt-3">
            Room is available for booking on this date.
          </p>
        )}

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-800 text-white rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
