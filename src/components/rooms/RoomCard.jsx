import { Edit2, Trash2, Users, Wifi, Wind, Tv, Coffee, Star } from "lucide-react";

export default function RoomCard({ room, onEdit, onDelete, user }) {
  const statusConfig = {
    Available: {
      bg: "bg-gradient-to-r from-green-50 to-emerald-50",
      text: "text-green-700",
      border: "border-green-200",
      icon: "🟢",
      glow: "shadow-green-400/20"
    },
    Occupied: {
      bg: "bg-gradient-to-r from-red-50 to-rose-50",
      text: "text-red-700",
      border: "border-red-200",
      icon: "🔴",
      glow: "shadow-red-400/20"
    },
    Cleaning: {
      bg: "bg-gradient-to-r from-yellow-50 to-amber-50",
      text: "text-yellow-700",
      border: "border-yellow-200",
      icon: "🟡",
      glow: "shadow-yellow-400/20"
    },
    Maintenance: {
      bg: "bg-gradient-to-r from-gray-50 to-slate-50",
      text: "text-gray-600",
      border: "border-gray-200",
      icon: "⚫",
      glow: "shadow-gray-400/20"
    },
  };

  const config = statusConfig[room.status] || statusConfig.Available;

  const amenitiesList = room.amenities
    ? Object.keys(room.amenities).filter((key) => room.amenities[key])
    : [];

  const addOnsList = room.add_ons
    ? Object.keys(room.add_ons).filter((key) => room.add_ons[key])
    : [];

  // Get amenity icon
  const getAmenityIcon = (amenity) => {
    const icons = {
      WiFi: <Wifi className="w-3 h-3" />,
      AC: <Wind className="w-3 h-3" />,
      TV: <Tv className="w-3 h-3" />,
      Coffee: <Coffee className="w-3 h-3" />,
    };
    return icons[amenity] || <Star className="w-3 h-3" />;
  };

  // Check if user has permission to edit/delete
  const isStaff = user?.role === "staff";

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:scale-105">
      {/* Decorative gradient background */}
      <div className="absolute -right-12 -top-12 w-40 h-40 bg-gradient-to-br from-blue-100 to-purple-100 opacity-20 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-start gap-3">
            {/* Room number badge */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {room.room_number}
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Room {room.room_number}
              </h2>
              <p className="text-xs text-gray-500 mt-1 font-medium uppercase tracking-wide">
                {room.category}
              </p>
            </div>
          </div>

          {/* Status badge */}
          <span
            className={`px-3 py-1.5 text-xs rounded-xl font-bold ${config.bg} ${config.text} ${config.border} border shadow-md ${config.glow} flex items-center gap-1.5`}
          >
            <span>{config.icon}</span>
            {room.status}
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-100">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ₹{room.price_per_night}
            </span>
            <span className="text-sm text-gray-500 font-medium">/ night</span>
          </div>
        </div>

        {/* Capacity */}
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">
                Capacity
              </span>
            </div>
            <p className="text-lg font-bold text-gray-900">
              {room.capacity} <span className="text-xs font-normal text-gray-500">people</span>
            </p>
          </div>

          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                Occupied
              </span>
            </div>
            <p className="text-lg font-bold text-gray-900">
              {room.current_occupancy}/{room.capacity}
            </p>
          </div>
        </div>

        <div className="my-4 border-t border-gray-100" />

        {/* Amenities */}
        <div className="mb-4">
          <p className="text-xs tracking-wide text-gray-500 font-bold mb-2 uppercase flex items-center gap-2">
            <Star className="w-3 h-3" />
            Amenities
          </p>
          <div className="flex flex-wrap gap-2">
            {amenitiesList.length ? (
              amenitiesList.map((a, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 text-xs bg-gradient-to-r from-gray-50 to-slate-50 px-3 py-1.5 rounded-lg text-gray-700 border border-gray-200 font-medium hover:shadow-md transition-shadow"
                >
                  {getAmenityIcon(a)}
                  {a}
                </span>
              ))
            ) : (
              <p className="text-xs text-gray-400 italic">No amenities</p>
            )}
          </div>
        </div>

        {/* Add-ons */}
        {addOnsList.length > 0 && (
          <div className="mb-4">
            <p className="text-xs tracking-wide text-gray-500 font-bold mb-2 uppercase flex items-center gap-2">
              <Coffee className="w-3 h-3" />
              Add-ons
            </p>
            <div className="flex flex-wrap gap-2">
              {addOnsList.map((a, i) => (
                <span
                  key={i}
                  className="text-xs bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-200 font-medium shadow-sm"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="my-4 border-t border-gray-100" />

        {/* Action buttons - Only show if user is staff */}
        {isStaff && (
          <div className="flex gap-3">
            <button
              onClick={() => onEdit(room)}
              className="group/btn flex-1 relative overflow-hidden px-4 py-3 rounded-xl bg-gradient-to-r from-[#0A1A2F] to-[#14273F] text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Edit2 className="w-4 h-4" />
                Edit
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button
              onClick={() => onDelete(room.id)}
              className="group/del relative overflow-hidden px-4 py-3 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-rose-700 opacity-0 group-hover/del:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        )}
      </div>

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
}