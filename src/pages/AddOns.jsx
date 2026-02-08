import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import Container from "../components/layout/Container";
import { toast } from 'react-toastify';

export default function AddOns() {
  const [addons, setAddOns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [hoveredRow, setHoveredRow] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Fetch all add-ons
  const fetchAddOns = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/addons`);
      setAddOns(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch add-ons");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddOns();
  }, []);

  // Create add-on
  const createAddOn = async () => {
    if (!newName.trim() || newPrice === "") return toast.warning("Enter name and price");
    try {
      await axios.post(`${API_BASE_URL}/api/addons`, {
        name: newName.trim(),
        price: Number(newPrice),
      });
      setNewName("");
      setNewPrice("");
      fetchAddOns();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create add-on");
    }
  };

  // Delete add-on
  const deleteAddOn = async (id) => {
    if (!window.confirm("Delete this add-on?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/addons/${id}`);
      fetchAddOns();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete add-on");
    }
  };

  // Pagination logic
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentRows = addons.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(addons.length / rowsPerPage);

  return (
    <Container>
      <div className="space-y-6">
        {/* ===== Add Add-On ===== */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-semibold text-[#0A1A2F] mb-6">
            Manage Add-Ons
          </h2>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <input
              type="text"
              placeholder="Add-On Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={createAddOn}
              className="px-6 py-2 bg-[#0A1A2F] text-white rounded-lg hover:bg-[#14273F] transition font-medium"
            >
              Add Add-On
            </button>
          </div>

          {/* Table */}
          {loading ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-16">
              <div className="flex flex-col items-center gap-3">
                <div className="text-5xl">⏳</div>
                <p className="text-gray-400 font-medium">Loading add-ons...</p>
              </div>
            </div>
          ) : currentRows.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-16">
              <div className="flex flex-col items-center gap-3">
                <div className="text-5xl">📭</div>
                <p className="text-gray-400 font-medium">No add-ons found</p>
                <p className="text-gray-300 text-sm">Create your first add-on to get started</p>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
                {/* Table Header */}
                <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50 border-b border-gray-200">
                  <table className="min-w-full text-sm table-fixed">
                    <thead>
                      <tr className="text-gray-700 text-xs font-bold uppercase tracking-wider">
                        <th className="w-[400px] px-6 py-4 text-left">Name</th>
                        <th className="w-[200px] px-6 py-4 text-left">Price</th>
                        <th className="w-[150px] px-6 py-4 text-center">Actions</th>
                      </tr>
                    </thead>
                  </table>
                </div>

                {/* Table Body */}
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm table-fixed">
                    <tbody className="divide-y divide-gray-100">
                      {currentRows.map((a) => (
                        <tr
                          key={a.id}
                          onMouseEnter={() => setHoveredRow(a.id)}
                          onMouseLeave={() => setHoveredRow(null)}
                          className={`transition-all duration-300 ${hoveredRow === a.id
                              ? "bg-gradient-to-r from-blue-50 to-purple-50 shadow-md"
                              : "hover:bg-gray-50"
                            }`}
                        >
                          {/* Name */}
                          <td className="w-[400px] px-6 py-4">
                            <span className="text-sm font-medium text-gray-900 capitalize">
                              {a.name}
                            </span>
                          </td>

                          {/* Price */}
                          <td className="w-[200px] px-6 py-4">
                            <div className="flex flex-col gap-1">
                              <span className="font-bold text-gray-900 text-sm">
                                ₹{Number(a.price).toLocaleString('en-IN')}
                              </span>
                              <span className="text-[11px] text-blue-600 font-medium">
                                per unit
                              </span>
                            </div>
                          </td>

                          {/* Actions */}
                          <td className="w-[150px] px-6 py-4">
                            <div className="flex items-center justify-center">
                              <ActionButton
                                onClick={() => deleteAddOn(a.id)}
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

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6 flex justify-between items-center">
                  <p className="text-sm font-medium text-gray-600">
                    Page <span className="font-bold text-blue-600">{currentPage}</span> of{" "}
                    <span className="font-bold text-blue-600">{totalPages}</span> • Showing{" "}
                    <span className="font-bold">{currentRows.length}</span> of{" "}
                    <span className="font-bold">{addons.length}</span> add-ons
                  </p>

                  <div className="flex gap-3">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Prev
                    </button>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Container>
  );
}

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