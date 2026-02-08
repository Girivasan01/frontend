import React from "react";

export default function ServedOrdersTable({
    orderMode,
    servedOrdersGrouped,
    prevPage,
    setPrevPage,
    totalServedPages,
    generatingBill,
    generateBill,
    paginate,
    handleDelete
}) {
    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-100 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-2xl">✓</span>
                Served Orders - Ready for Billing ({servedOrdersGrouped.length})
            </h2>

            <table className="w-full text-sm">
                <thead className="bg-green-50 text-gray-700 border-b border-gray-200">
                    <tr>
                        <th className="p-3 text-left">
                            {orderMode === "restaurant" ? "Table" : "Room"}
                        </th>
                        {orderMode === "hotel" && <th className="p-3 text-left">Guest</th>}
                        <th className="p-3 text-left">Items</th>
                        <th className="p-3 text-right">Subtotal</th>
                        <th className="p-3 text-right">Tax (5%)</th>
                        <th className="p-3 text-right">Total</th>
                        <th className="p-3 text-center">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {paginate(servedOrdersGrouped, prevPage).map((group) => {
                        const subtotal = group.orders.reduce(
                            (sum, o) => sum + o.quantity * o.price,
                            0
                        );
                        const tax = subtotal * 0.05;
                        const total = subtotal + tax;

                        return (
                            <tr
                                key={group.identifier}
                                className="border-t hover:bg-green-50 transition"
                            >
                                <td className="p-3 font-semibold">
                                    #
                                    {orderMode === "restaurant"
                                        ? `Table ${group.identifier}`
                                        : `Booking ${group.identifier}`}
                                </td>
                                {orderMode === "hotel" && (
                                    <td className="p-3">
                                        <div className="font-medium">
                                            {group.orders[0]?.customer_name}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Booking #{group.orders[0]?.booking_id}
                                        </div>
                                    </td>
                                )}
                                <td className="p-3 text-sm">
                                    <div className="space-y-1">
                                        {group.orders.map((o, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center justify-between"
                                            >
                                                <span>{o.item_name}</span>
                                                <span className="ml-2 text-gray-500 text-xs">
                                                    ×{o.quantity}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </td>
                                <td className="p-3 text-right">₹{subtotal.toFixed(2)}</td>
                                <td className="p-3 text-right">₹{tax.toFixed(2)}</td>
                                <td className="p-3 text-right font-bold text-green-700">
                                    ₹{total.toFixed(2)}
                                </td>
                                <td className="p-3 text-center">
                                    <div className="flex items-center justify-center gap-2">

                                        {/* Generate Bill */}
                                        <button
                                        onClick={() => generateBill(group.identifier, group)}
                                        disabled={generatingBill}
                                        className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold rounded text-sm transition"
                                        >
                                        {generatingBill ? "Processing..." : "📄 Generate"}
                                        </button>

                                        {/* Delete Orders */}
                                        <button
                                            onClick={() => {
                                                if (window.confirm("Delete this table's orders?")) {
                                                    handleDelete(group.identifier);
                                                }
                                            }}
                                            className="px-2 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition"
                                            title="Delete"
                                        >
                                            🗑
                                        </button>


                                    </div>
                                    </td>

                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <div className="mt-4 flex justify-end gap-2">
                <button
                    disabled={prevPage === 1}
                    onClick={() => setPrevPage(prevPage - 1)}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 transition text-sm"
                >
                    Prev
                </button>
                <span className="px-3 py-1 text-gray-600 text-sm">
                    {prevPage} / {totalServedPages}
                </span>
                <button
                    disabled={prevPage === totalServedPages}
                    onClick={() => setPrevPage(prevPage + 1)}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 transition text-sm"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
