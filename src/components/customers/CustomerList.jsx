import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Eye,
  Trash2,
  Edit2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from 'react-toastify';

import CustomerForm from "./CustomerForm";
import CustomerDetails from "./CustomerDetails";
import SearchInput from "../common/SearchInput";
import { API_BASE_URL } from "../../config";

const ITEMS_PER_PAGE = 6;

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // modal states
  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [showFormModal, setShowFormModal] = useState(false);

  /* ================= FETCH ================= */
  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/api/customers`);
      setCustomers(res.data || []);
      setPage(1);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  /* ================= SEARCH ================= */
  const filteredCustomers = useMemo(() => {
    if (!search.trim()) return customers;
    const text = search.toLowerCase();
    return customers.filter(
      (c) =>
        c.name?.toLowerCase().includes(text) ||
        c.email?.toLowerCase().includes(text) ||
        c.contact?.toLowerCase().includes(text)
    );
  }, [customers, search]);

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(filteredCustomers.length / ITEMS_PER_PAGE);

  const paginatedCustomers = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredCustomers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredCustomers, page]);

  /* ================= SAVE ================= */
  const saveCustomer = async (formData) => {
    try {
      const config = { headers: { "Content-Type": "multipart/form-data" } };

      if (editCustomer?.id) {
        await axios.put(
          `${API_BASE_URL}/api/customers/${editCustomer.id}`,
          formData,
          config
        );
      } else {
        await axios.post(`${API_BASE_URL}/api/customers`, formData, config);
      }

      setShowFormModal(false);
      setEditCustomer(null);
      fetchCustomers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save customer");
    }
  };

  /* ================= DELETE ================= */
  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/customers/${id}`);
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete customer");
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-2xl font-bold text-gray-800">Customers</h3>

        <div className="flex gap-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search customers..."
            className="w-72"
          />

          <button
            onClick={() => {
              setEditCustomer(null);
              setShowFormModal(true);
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium shadow hover:shadow-lg transition"
          >
            + Add Customer
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gradient-to-r from-slate-50 to-blue-50 text-xs uppercase font-bold text-gray-600">
            <tr>
              <th className="px-6 py-4 text-left">Customer</th>
              <th className="px-6 py-4 text-left">Contact</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">ID Proof</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <SkeletonRows />
            ) : paginatedCustomers.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-16 text-center text-gray-400">
                  No customers found
                </td>
              </tr>
            ) : (
              paginatedCustomers.map((c) => (
                <tr
                  key={c.id}
                  className="hover:bg-gradient-to-r from-blue-50 to-purple-50 transition"
                >
                  <td className="px-6 py-4 font-medium capitalize">
                    {c.name}
                  </td>
                  <td className="px-6 py-4">{c.contact}</td>
                  <td className="px-6 py-4">{c.email || "—"}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {c.id_type} • {c.id_number}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <ActionBtn
                        icon={<Eye size={16} />}
                        title="View"
                        color="blue"
                        onClick={() => setViewCustomer(c)}
                      />
                      <ActionBtn
                        icon={<Edit2 size={16} />}
                        title="Edit"
                        color="yellow"
                        onClick={() => {
                          setEditCustomer(c);
                          setShowFormModal(true);
                        }}
                      />
                      <ActionBtn
                        icon={<Trash2 size={16} />}
                        title="Delete"
                        color="red"
                        onClick={() => deleteCustomer(c.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Page <b>{page}</b> of <b>{totalPages}</b>
          </p>

          <div className="flex gap-2">
            <PageBtn disabled={page === 1} onClick={() => setPage(page - 1)}>
              <ChevronLeft size={16} /> Prev
            </PageBtn>
            <PageBtn
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next <ChevronRight size={16} />
            </PageBtn>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewCustomer && (
        <CustomerDetails
          customer={viewCustomer}
          onClose={() => setViewCustomer(null)}
        />
      )}

      {/* ADD / EDIT MODAL */}
      {showFormModal && (
        <Modal onClose={() => setShowFormModal(false)}>
          <CustomerForm
            existing={editCustomer}
            onSave={saveCustomer}
            onCancel={() => setShowFormModal(false)}
          />
        </Modal>
      )}
    </div>
  );
}

/* ================= REUSABLE UI ================= */

const Modal = ({ children, onClose }) => (
  <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>
      {children}
    </div>
  </div>
);

const ActionBtn = ({ icon, title, color, onClick }) => {
  const map = {
    blue: "bg-blue-100 text-blue-600 hover:bg-blue-200",
    yellow: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
    red: "bg-red-100 text-red-600 hover:bg-red-200",
  };

  return (
    <button
      title={title}
      onClick={onClick}
      className={`p-2 rounded-lg transition hover:scale-110 ${map[color]}`}
    >
      {icon}
    </button>
  );
};

const PageBtn = ({ children, ...props }) => (
  <button
    {...props}
    className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50 disabled:opacity-40 flex items-center gap-2"
  >
    {children}
  </button>
);

const SkeletonRows = () =>
  Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
    <tr key={i} className="animate-pulse">
      {Array.from({ length: 5 }).map((__, j) => (
        <td key={j} className="px-6 py-4">
          <div className="h-4 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  ));
