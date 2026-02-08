import React from "react";

export default function LiveOrdersTable({
    orderMode,
    liveOrders,
    loading,
    livePage,
    setLivePage,
    totalLivePages,
    updateStatus,
    paginate,
}) {
    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-100 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-2xl">🕐</span>
                Live {orderMode === "restaurant" ? "Restaurant" : "Kitchen"} Orders ({liveOrders.length})
            </h2>

            {loading ? (
                <p className="text-gray-500">Loading orders...</p>
            ) : liveOrders.length === 0 ? (
                <p className="text-gray-500">No active orders</p>
            ) : (
                <>
                    <table className="w-full text-sm">
                        <thead className="bg-blue-50 text-gray-700 border-b border-gray-200">
                            <tr>
                                <th className="p-3 text-left">
                                    {orderMode === "restaurant" ? "Table" : "Room"}
                                </th>
                                {orderMode === "hotel" && (
                                    <th className="p-3 text-left">Guest</th>
                                )}
                                <th className="p-3 text-left">Item</th>
                                <th className="p-3 text-center">Qty</th>
                                <th className="p-3 text-right">Price</th>
                                <th className="p-3 text-right">Total</th>
                                <th className="p-3 text-center">Kitchen Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginate(liveOrders, livePage).map((o) => (
                                <tr key={o.id} className="border-t hover:bg-gray-50 transition">
                                    <td className="p-3 font-semibold">
                                        {orderMode === "restaurant"
                                            ? `#${o.table_number}`
                                            : `#${o.room_number}`}
                                    </td>
                                    {orderMode === "hotel" && (
                                        <td className="p-3">
                                            <div className="font-medium">{o.customer_name}</div>
                                            <div className="text-xs text-gray-500">
                                                Booking #{o.booking_id}
                                            </div>
                                        </td>
                                    )}
                                    <td className="p-3">{o.item_name}</td>
                                    <td className="p-3 text-center">{o.quantity}</td>
                                    <td className="p-3 text-right">₹{o.price}</td>
                                    <td className="p-3 text-right font-semibold">
                                        ₹{o.quantity * o.price}
                                    </td>
                                    <td className="p-3 text-center">
                                        <select
                                            value={o.status}
                                            onChange={(e) => updateStatus(o.id, e.target.value)}
                                            className="px-2 py-1 rounded-lg border border-gray-300 text-xs font-medium focus:outline-none focus:border-blue-500"
                                        >
                                            <option>Pending</option>
                                            <option>Preparing</option>
                                            <option>Served</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="mt-4 flex justify-end gap-2">
                        <button
                            disabled={livePage === 1}
                            onClick={() => setLivePage(livePage - 1)}
                            className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 transition text-sm"
                        >
                            Prev
                        </button>
                        <span className="px-3 py-1 text-gray-600 text-sm">
                            {livePage} / {totalLivePages}
                        </span>
                        <button
                            disabled={livePage === totalLivePages}
                            onClick={() => setLivePage(livePage + 1)}
                            className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 transition text-sm"
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
