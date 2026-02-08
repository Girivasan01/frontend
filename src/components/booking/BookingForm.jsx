import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import { toast } from "react-toastify";

export default function BookingForm({
  initialData,
  selectedDate,
  onSubmit,
  onCancel,
}) {
  const [customers, setCustomers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [availableAddons, setAvailableAddons] = useState([]);
  const [selectedRoomCapacity, setSelectedRoomCapacity] = useState(null);
  const [calendarBookings, setCalendarBookings] = useState([]);
  const [roomWarning, setRoomWarning] = useState("");

  const isEditing = Boolean(initialData);

  const pad = (n) => n.toString().padStart(2, "0");

  // Format JS Date → datetime-local string
  const formatLocalDateTime = (date) => {
    return (
      date.getFullYear() +
      "-" +
      pad(date.getMonth() + 1) +
      "-" +
      pad(date.getDate()) +
      "T" +
      pad(date.getHours()) +
      ":" +
      pad(date.getMinutes())
    );
  };

  // Format DB date (ISO or UTC) safely into local datetime-local format
  const formatFromDB = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    return (
      date.getFullYear() +
      "-" +
      pad(date.getMonth() + 1) +
      "-" +
      pad(date.getDate()) +
      "T" +
      pad(date.getHours()) +
      ":" +
      pad(date.getMinutes())
    );
  };

  // Default check-in 1PM / check-out 11AM IST
  const getDefaultDateTimes = (clickedDate) => {
    const base = clickedDate ? new Date(clickedDate) : new Date();

    // 🔥 Create LOCAL date properly (avoid UTC shift)
    const localDate = new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate(),
    );

    const checkIn = new Date(localDate);
    checkIn.setHours(13, 0, 0, 0); // 1 PM IST

    const checkOut = new Date(localDate);
    checkOut.setDate(checkOut.getDate() + 1);
    checkOut.setHours(11, 0, 0, 0); // 11 AM IST

    return {
      check_in: formatLocalDateTime(checkIn),
      check_out: formatLocalDateTime(checkOut),
    };
  };

  const [form, setForm] = useState(() => {
    // 🔹 If editing existing booking
    if (initialData && initialData.check_in) {
      return {
        ...initialData,
        check_in: formatFromDB(initialData.check_in),
        check_out: formatFromDB(initialData.check_out),
      };
    }

    // 🔹 Creating from calendar click
    return {
      booking_id: "BK-" + Date.now(),
      customer_id: "",
      room_id: initialData?.room_id || "",
      ...getDefaultDateTimes(selectedDate), // 🔥 USE selectedDate
      price: "",
      status: "Checked-in",
      people_count: 1,
      advance_paid: "",
      add_ons: {},
    };
  });

  const isRoomAvailableForDates = (roomId) => {
    if (!form.check_in) return true;

    const checkIn = new Date(form.check_in);
    const checkOut = form.check_out
      ? new Date(form.check_out)
      : new Date(checkIn.getTime() + 24 * 60 * 60 * 1000);

    return !calendarBookings.some((b) => {
      if (b.room_id !== roomId) return false;

      const existingStart = new Date(b.check_in);
      const existingEnd = b.check_out
        ? new Date(b.check_out)
        : new Date(existingStart.getTime() + 24 * 60 * 60 * 1000);

      return checkIn < existingEnd && checkOut > existingStart;
    });
  };

  // const localToUTC = (localDateTime) => {
  //   if (!localDateTime) return null;

  //   const localDate = new Date(localDateTime);
  //   const utcTime =
  //     localDate.getTime() - localDate.getTimezoneOffset() * 60000;

  //   return new Date(utcTime).toISOString();
  // };

  /* ===================== FETCH DATA ===================== */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const [resCustomers, resRooms, resAddons, resCalendar] =
          await Promise.all([
            axios.get(`${API_BASE_URL}/api/customers`),
            axios.get(`${API_BASE_URL}/api/rooms`),
            axios.get(`${API_BASE_URL}/api/addons`),
            axios.get(`${API_BASE_URL}/api/bookings/calendar`, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),
          ]);

        setCustomers(resCustomers.data);
        setRooms(resRooms.data);
        setAvailableAddons(resAddons.data);
        setCalendarBookings(resCalendar.data);

        // Initialize add-ons
        const addonsObj = {};
        resAddons.data.forEach((a) => {
          addonsObj[a.name] = false;
        });

        setForm((prev) => ({
          ...prev,
          add_ons: initialData?.add_ons
            ? resAddons.data.reduce((acc, a) => {
              acc[a.name] = initialData.add_ons.includes(a.name);
              return acc;
            }, {})
            : addonsObj,
        }));
      } catch (error) {
        console.error(error);
        toast.error("Failed to load required data.");
      }
    };

    fetchData();
  }, [initialData]);

  /* ===================== AUTO PRICE ===================== */
  useEffect(() => {
    if (!form.room_id) return;

    const selectedRoom = rooms.find((r) => r.id === Number(form.room_id));

    if (selectedRoom) {
      const roomPrice = Number(selectedRoom.price_per_night || 0);

      setForm((prev) => ({
        ...prev,
        price: roomPrice,
      }));

      setSelectedRoomCapacity(selectedRoom.capacity);
    }
  }, [form.room_id, rooms]);

  useEffect(() => {
    if (!form.room_id) return;

    const conflict = getRoomConflict(form.room_id);

    if (conflict) {
      setRoomWarning(
        `⚠️ This room is already booked from 
        ${conflict.start.toLocaleDateString()} 
        to ${conflict.end.toLocaleDateString()}`,
      );
    } else {
      setRoomWarning("");
    }
  }, [form.check_in, form.check_out, form.room_id]);

  /* ===================== HANDLERS ===================== */

  // const toUTCISOString = (localDateTime) => {
  //   if (!localDateTime) return "";
  //   return new Date(localDateTime).toISOString();
  // };

  const getRoomConflict = (roomId) => {
    const roomBookings = calendarBookings.filter((b) => b.room_id === roomId);

    if (roomBookings.length === 0) return null;

    // 🔹 If no dates selected → show first booking info
    if (!form.check_in) {
      const b = roomBookings[0];
      return {
        start: new Date(b.check_in),
        end: b.check_out
          ? new Date(b.check_out)
          : new Date(new Date(b.check_in).getTime() + 24 * 60 * 60 * 1000),
        reason: "nodates",
      };
    }

    // 🔹 Normal overlap logic when dates exist
    const checkIn = new Date(form.check_in);
    const checkOut = form.check_out
      ? new Date(form.check_out)
      : new Date(checkIn.getTime() + 24 * 60 * 60 * 1000);

    for (const b of roomBookings) {
      const existingStart = new Date(b.check_in);
      const existingEnd = b.check_out
        ? new Date(b.check_out)
        : new Date(existingStart.getTime() + 24 * 60 * 60 * 1000);

      if (checkIn < existingEnd && checkOut > existingStart) {
        return {
          start: existingStart,
          end: existingEnd,
          reason: "overlap",
        };
      }
    }

    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // datetime-local → store as LOCAL STRING
    if (name === "check_in" || name === "check_out") {
      setForm((prev) => ({
        ...prev,
        [name]: value, // ✅ keep local
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoomChange = (e) => {
    const roomId = Number(e.target.value);
    if (!roomId) return;

    const conflict = getRoomConflict(roomId);

    // ✅ Always allow selection
    setForm((prev) => ({
      ...prev,
      room_id: roomId,
    }));

    // ⚠️ Only show warning
    if (conflict) {
      setRoomWarning(
        `This room is already booked from 
        ${conflict.start.toLocaleDateString()} 
        to ${conflict.end.toLocaleDateString()}`,
      );
    } else {
      setRoomWarning("");
    }
  };

  // ✅ Toggle dynamic add-on
  const toggleAddon = (addonName) => {
    setForm((prev) => ({
      ...prev,
      add_ons: {
        ...prev.add_ons,
        [addonName]: !prev.add_ons[addonName],
      },
    }));
  };

  const handleSubmit = () => {
    if (!form.customer_id || !form.room_id) {
      toast.warning("Please select a customer and room.");
      return;
    }

    const conflict = getRoomConflict(form.room_id);

    if (conflict) {
      toast.warning(
        `Cannot save booking.\n\nRoom is already booked from 
        ${conflict.start.toLocaleDateString()} 
        to ${conflict.end.toLocaleDateString()}`,
      );
      return; // ❌ stop submission
    }

    const selectedAddOns = availableAddons
      .filter((addon) => form.add_ons[addon.name])
      .map((addon) => ({
        description: addon.name,
        amount: addon.price,
      }));

    const payload = {
      ...form,
      check_in: form.check_in || null,
      check_out: form.check_out || null,
      add_ons: selectedAddOns,
    };

    onSubmit(payload);
  };

  /* ===================== UI ===================== */
  return (
    <div>
      <h2 className="text-2xl font-semibold text-[#0A1B4D] mb-5">
        {isEditing ? "Edit Booking" : "Create Booking"}
      </h2>

      <div className="grid grid-cols-3 gap-4">
        {/* Booking ID */}
        <div>
          <label className="text-sm font-medium">Booking ID</label>
          <input
            disabled
            value={form.booking_id}
            className="w-full px-3 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        {/* Customer */}
        <div>
          <label className="text-sm font-medium">Customer</label>
          <select
            name="customer_id"
            value={form.customer_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg mt-1"
          >
            <option value="">Choose customer</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.contact}
              </option>
            ))}
          </select>
        </div>

        {/* Number of Guests */}
        <div>
          <label className="text-sm font-medium">Number of Guests</label>
          <input
            type="number"
            min={1}
            name="people_count"
            value={form.people_count ?? ""}
            onInput={(e) => {
              const val = e.target.value;
              setForm((prev) => ({
                ...prev,
                people_count: val === "" ? "" : Number(val),
              }));
            }}
            className="w-full px-3 py-2 border rounded-lg mt-1"
          />

          {selectedRoomCapacity && (
            <p className="text-xs text-gray-500 mt-1">
              Room capacity: {selectedRoomCapacity} guests
            </p>
          )}

          {selectedRoomCapacity && form.people_count > selectedRoomCapacity && (
            <p className="text-yellow-600 text-xs mt-1">
              ⚠️ Exceeds recommended room capacity ({selectedRoomCapacity}{" "}
              guests)
            </p>
          )}
        </div>

        {/* Room */}
        <div>
          <label className="text-sm font-medium">Room</label>
          <select
            name="room_id"
            value={form.room_id}
            onChange={handleRoomChange}
            className="w-full px-3 py-2 border rounded-lg mt-1"
          >
            <option value="">Choose room</option>
            {rooms.map((r) => {
              const available = isRoomAvailableForDates(r.id);

              return (
                <option key={r.id} value={r.id}>
                  Room {r.room_number} — {r.category}
                </option>
              );
            })}
          </select>
          {roomWarning && (
            <p className="text-red-600 text-xs mt-1">{roomWarning}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="text-sm font-medium">Room Price</label>
          <input
            readOnly
            value={form.price}
            className="w-full px-3 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        {/* Advance Paid */}
        <div>
          <label className="text-sm font-medium">Advance Amount</label>
          <input
            type="number"
            min={0}
            name="advance_paid"
            value={form.advance_paid ?? ""}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                advance_paid:
                  e.target.value === "" ? "" : Number(e.target.value),
              }))
            }
            className="w-full px-3 py-2 border rounded-lg mt-1"
          />
        </div>

        {/* Check-in */}
        <div>
          <label className="text-sm font-medium">Check-in</label>
          <input
            type="datetime-local"
            name="check_in"
            value={form.check_in || ""}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg mt-1"
          />
        </div>

        {/* Check-out */}
        <div>
          <label className="text-sm font-medium">Check-out</label>
          <input
            type="datetime-local"
            name="check_out"
            value={form.check_out || ""}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg mt-1"
          />
        </div>

        {/* Status */}
        <div>
          <label className="text-sm font-medium">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg mt-1"
          >
            {" "}
            <option value="Checked-in">Checked-in</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Checked-out">Checked-out</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* ================= ADD-ONS ================= */}
      <div className="mt-6">
        <p className="text-sm font-medium mb-2">Add-ons</p>
        <div className="flex flex-wrap gap-2">
          {availableAddons.map((addon) => (
            <button
              key={addon.id}
              type="button"
              onClick={() => toggleAddon(addon.name)}
              className={`px-3 py-1 rounded-full text-sm border transition ${form.add_ons[addon.name]
                  ? "bg-blue-600 text-white border-blue-700"
                  : "bg-gray-100 border-gray-300 text-gray-700"
                }`}
            >
              {addon.name} (₹{addon.price})
            </button>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-[#0A1B4D] text-white rounded-lg hover:bg-[#091642]"
        >
          Save Booking
        </button>
      </div>
    </div>
  );
}
