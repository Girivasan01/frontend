import React, { useState, useEffect } from "react";
import Container from "../components/layout/Container";
import BookingList from "../components/booking/BookingList";
import BookingForm from "../components/booking/BookingForm";
import auth from "../auth/axiosInstance";
import SearchInput from "../components/common/SearchInput";
import StatusDropdown from "../components/booking/DropDown";
import { toast } from 'react-toastify';

export default function Booking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("Checked-in");

  // Search related
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [filteredBookings, setFilteredBookings] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  /* ================= FETCH BOOKINGS ================= */
  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await auth.get("/bookings");
      setBookings(res.data);
      setFilteredBookings(res.data); // initial
    } catch (error) {
      console.error(error);
      toast.error("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  /* ================= SEARCH WITH LOADING ================= */
  useEffect(() => {
    setSearchLoading(true);

    const timer = setTimeout(() => {
      let result = bookings;

      // 🔍 Search filter
      if (search.trim()) {
        const searchText = search.toLowerCase();

        result = result.filter(
          (booking) =>
            String(booking.id).includes(searchText) ||
            booking.booking_id?.toLowerCase().includes(searchText) ||
            booking.customer_name?.toLowerCase().includes(searchText) ||
            booking.customer_contact?.toLowerCase().includes(searchText),
        );
      }

      // 🚦 Status filter
      if (status !== "ALL") {
        result = result.filter(
          (booking) => booking.status?.toLowerCase() === status.toLowerCase(),
        );
      }

      setFilteredBookings(result);
      setSearchLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, status, bookings]);

  /* ================= CRUD ================= */
  const handleSubmit = async (data) => {
    try {
      if (editingBooking) {
        await auth.put(`/bookings/${editingBooking.id}`, data);
      } else {
        await auth.post(`/bookings`, data);
      }

      setModalOpen(false);
      setEditingBooking(null);
      fetchBookings();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save booking");
    }
  };

  const handleDelete = async (id) => {
    try {
      await auth.delete(`/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete booking");
    }
  };

  const handleCheckoutSave = async (id, updatedData) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updatedData } : b)),
    );

    try {
      await auth.put(`/bookings/${id}`, updatedData);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update booking");
    }
  };

  /* ================= UI ================= */
  return (
    <Container>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-royal-900">Bookings</h1>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by booking ID, customer name or contact"
          className="w-80"
        />

        <StatusDropdown value={status} onChange={setStatus} />

        <button
          className="px-4 py-2 bg-[#0A1B4D] text-white rounded-lg shadow-md hover:bg-[#091642] transition-all"
          onClick={() => setModalOpen(true)}
        >
          Create Booking
        </button>
      </div>

      <BookingList
        bookings={filteredBookings}
        loading={loading || searchLoading}
        onEdit={(b) => {
          setEditingBooking(b);
          setModalOpen(true);
        }}
        onDelete={handleDelete}
        onCheckoutSave={handleCheckoutSave}
      />

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl shadow-xl relative">
            <BookingForm
              initialData={editingBooking}
              onSubmit={handleSubmit}
              onCancel={() => {
                setModalOpen(false);
                setEditingBooking(null);
              }}
            />
          </div>
        </div>
      )}
    </Container>
  );
}
