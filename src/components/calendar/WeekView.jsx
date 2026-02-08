export default function WeekView({
  weekStart,
  rooms,
  getWeekDays,
  formatDate,
  getBookingForRoomOnDate,
  onRoomDateClick,
}) {
  const weekDays = getWeekDays(weekStart);
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return (
    <div className="p-6">
      {/* Week grid */}
      <div className="grid grid-cols-7 gap-3">
        {weekDays.map((date, dayIdx) => {
          const dateStr = formatDate(date);
          const isToday = date.toDateString() === new Date().toDateString();
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;
          const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));

          const bookedRooms = rooms.filter(room =>
            getBookingForRoomOnDate(room, dateStr)
          );
          const availableRooms = rooms.filter(room =>
            !getBookingForRoomOnDate(room, dateStr)
          );

          return (
            <div
              key={`week-day-${dayIdx}`}
              className={`group relative border-2 rounded-2xl p-3 min-h-full overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl ${
                isWeekend
                  ? "bg-gradient-to-br from-purple-50/50 to-pink-50/50"
                  : "bg-white"
              } ${
                isToday
                  ? "border-blue-500 shadow-lg ring-4 ring-blue-200"
                  : "border-gray-200 hover:border-blue-300"
              } ${isPast && !isToday ? "opacity-60" : ""}`}
            >
              {/* Day header */}
              <div className="flex flex-col items-center justify-center mb-4 p-3 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100">
                <div className={`text-sm font-bold ${
                  isToday
                    ? "text-blue-600"
                    : isWeekend
                    ? "text-purple-600"
                    : "text-blue-700"
                }`}>
                  {dayNames[date.getDay()]}
                </div>
                <div className={`text-2xl font-bold ${
                  isToday
                    ? "text-blue-700"
                    : isWeekend
                    ? "text-purple-700"
                    : "text-gray-800"
                }`}>
                  {date.getDate()}
                </div>
                <div className={`text-xs ${
                  isToday
                    ? "text-blue-600"
                    : "text-gray-500"
                }`}>
                  {date.toLocaleDateString("en-US", { month: "short" })}
                </div>
                {isToday && (
                  <span className="text-xs font-semibold bg-blue-200 text-blue-700 px-2 py-1 rounded-full mt-1">
                    Today
                  </span>
                )}
              </div>

              {/* Room status summary */}
              <div className="flex gap-2 mb-3 text-xs justify-center">
                <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-green-700">{availableRooms.length}</span>
                </div>
                <div className="flex items-center gap-1 bg-red-50 px-2 py-1 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="font-semibold text-red-700">{bookedRooms.length}</span>
                </div>
              </div>

              {/* Room boxes */}
              <div className="flex flex-wrap gap-1.5 overflow-y-auto flex-1 justify-center">
                {rooms.map((room) => {
                  const booking = getBookingForRoomOnDate(room, dateStr);
                  const isBooked = !!booking;

                  return (
                    <button
                      key={room.id}
                      onClick={() => onRoomDateClick(room, date)}
                      className={`text-[10px] font-bold px-2 py-1 rounded-lg text-white transition-all duration-200 hover:shadow-lg cursor-pointer flex-shrink-0 transform hover:-translate-y-0.5 ${
                        isBooked
                          ? "bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                          : "bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700"
                      }`}
                      title={`Room ${room.room_number} - ${isBooked ? "Booked" : "Available"}`}
                    >
                      {room.room_number}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}