import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import { toast } from 'react-toastify';

import BillingTable from "./BillingTable";
import BillingModal from "./BillingModal";
import Pagination from "./Pagination";
import SearchInput from "../common/SearchInput";
import { LoadingSpinner } from "../common/LoadingSpinner";

const PAGE_SIZE = 8;

const BillingList = () => {
  const [billings, setBillings] = useState([]);
  const [filteredBillings, setFilteredBillings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBill, setSelectedBill] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [rowGstStatus, setRowGstStatus] = useState({});

  const [gstIncluded, setGstIncluded] = useState(true);
  const [availableAddOns, setAvailableAddOns] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const [form, setForm] = useState({
    room_price: 0,
    add_ons: [],
    kitchen_orders: [],
    discount: 0,
  });

  /* ================= FETCH BILLINGS ================= */
  const fetchBills = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/api/billings`);
      setBillings(res.data || []);
      setFilteredBillings(res.data || []);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch bills");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH ADD-ONS ================= */
  const fetchAddOns = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/addons`);
      setAvailableAddOns(res.data || []);
    } catch (err) {
      console.error("Failed to fetch add-ons", err);
    }
  };

  /* ================= FETCH KITCHEN ITEMS ================= */
  const fetchKitchenMenu = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/kitchen/items`);
      setMenuItems(res.data || []);
    } catch (err) {
      console.error("Failed to fetch kitchen menu", err);
    }
  };

  /* ================= DELETE BILL ================= */
  const handleDeleteBill = async (billId) => {
    try {
      const token = localStorage.getItem("token"); // or sessionStorage

      await axios.delete(
        `${API_BASE_URL}/api/billings/${billId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ REQUIRED
          },
        }
      );

      // Remove deleted bill from UI
      setBillings((prev) => prev.filter((b) => b.bill_id !== billId));
      setFilteredBillings((prev) => prev.filter((b) => b.bill_id !== billId));
    } catch (err) {
      console.error("Failed to delete bill", err);
      toast.error("Failed to delete bill");
    }
  };


  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    fetchBills();
    fetchAddOns();
    fetchKitchenMenu();
  }, []);

  /* ================= SEARCH (WITH LOADING) ================= */
  useEffect(() => {
    setSearchLoading(true);

    const timer = setTimeout(() => {
      if (!search.trim()) {
        setFilteredBillings(billings);
      } else {
        const text = search.toLowerCase();

        const result = billings.filter((bill) => {
          return (
            bill.booking_id?.toLowerCase().includes(text) ||
            bill.customer_name?.toLowerCase().includes(text)
          );
        });

        setFilteredBillings(result);
      }

      setCurrentPage(1);
      setSearchLoading(false);
    }, 300); // debounce

    return () => clearTimeout(timer);
  }, [search, billings]);

  /* ================= OPEN MODAL ================= */
  const parseBillAddOns = (addOns) => {
    if (!Array.isArray(addOns)) return [];
    return addOns.map((a) => ({
      name: a.name,
      qty: Number(a.qty) || 1,
      price: Number(a.price) || 0,
    }));
  };

  const openModal = async (bill, gstStatus) => {
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/billings/${bill.bill_id}` // bill_id is DB id → correct here
      );

      setSelectedBill(res.data);

      const checkIn = new Date(res.data.check_in);
      const checkOut = new Date(res.data.check_out);

      // Set time to 00:00 to avoid timezone issues
      checkIn.setHours(0, 0, 0, 0);
      checkOut.setHours(0, 0, 0, 0);

      // Calculate nights properly
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const nights = timeDiff > 0
        ? Math.ceil(timeDiff / (1000 * 60 * 60 * 24))
        : 1;

      // Get per-night price from backend
      const pricePerNight = Number(res.data.room_price || 0);

      // Multiply correctly
      const calculatedRoomTotal = pricePerNight * nights;


      setForm({
        room_price: calculatedRoomTotal, // ✅ FIXED
        add_ons: parseBillAddOns(res.data.add_ons),
        kitchen_orders: res.data.kitchen_orders || [],
        discount: 0,
      });

      setRowGstStatus((prev) => ({
        ...prev,
        [bill.bill_id]: gstStatus
      }));
      setGstIncluded(gstStatus === "With GST");
      setModalOpen(true);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch bill details");
    }
  };

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(filteredBillings.length / PAGE_SIZE);

  const paginatedBills = filteredBillings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  /* ================= UI ================= */
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-[#0A1A2F]">
          Billing
        </h3>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by booking ID or customer name"
          className="w-85"
        />
      </div>

      {loading || searchLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          <BillingTable
            billings={paginatedBills}
            onOpen={openModal}
            onDelete={handleDeleteBill}
            rowGstStatus={rowGstStatus}
            onGstStatusChange={(billId, status) =>
              setRowGstStatus(prev => ({ ...prev, [billId]: status }))
            }
          />

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}

      {/* ================= MODAL ================= */}
      <BillingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedBill={selectedBill}
        form={form}
        setForm={setForm}
        gstIncluded={gstIncluded}
        setGstIncluded={setGstIncluded}
        onGstChange={(status) => {
          if (selectedBill) {
            setRowGstStatus(prev => ({ ...prev, [selectedBill.bill_id]: status }));
          }
        }}
        availableAddOns={availableAddOns}
        menuItems={menuItems}
      />
    </div>
  );
};

export default BillingList;
