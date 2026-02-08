import { generateInvoicePDF } from "../../utils/invoicePdf";

const formatIST = (dateStr) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default function BillingPreview({
  selectedBill,
  form,
  gstIncluded,
  GST_RATE,
  calculateSubtotal,
  totalAmount,
  advancePaid,
  balanceAmount,
}) {
  /* ===================== SAFETY GUARD ===================== */
  if (!selectedBill || !form) {
    return (
      <div className="flex-1 bg-white p-6 rounded-xl shadow-sm flex items-center justify-center text-gray-400">
        Select a bill to preview
      </div>
    );
  }

  /* ===================== DEFAULT FALLBACKS ===================== */
  const {
    booking_id = "-",
    customer_name = "-",
    customer_id = "-",
    room_id = "-",
    check_in,
    check_out,
  } = selectedBill;

  const addOns = Array.isArray(form.add_ons) ? form.add_ons : [];
  // const kitchenOrders = Array.isArray(form.kitchen_orders)
  //   ? form.kitchen_orders
  //   : [];

  const subtotal = calculateSubtotal?.() || 0;

  return (
    <div className="flex-1 bg-white p-6 rounded-xl shadow-sm overflow-auto max-h-[80vh] space-y-2">
      <h3 className="font-semibold text-[#0A1A2F] text-lg mb-2">
        Bill Preview
      </h3>

      <div className="text-sm text-gray-700 space-y-1">
        <p>
          <b>Booking ID:</b> {booking_id}
        </p>
        <p>
          <b>Customer:</b> {customer_name}
        </p>
        <p className="text-xs text-gray-500">
          Customer ID: {customer_id}
        </p>

        <p>
          <b>Room ID:</b> {room_id}
        </p>
        <p>
          <b>Room Category:</b> {selectedBill.room_category || "N/A"}
        </p>
        <p>
          <b>Check-in:</b> {formatIST(check_in)}
        </p>
        <p>
          <b>Check-out:</b> {formatIST(check_out)}
        </p>

        <hr className="my-2 border-gray-200" />

        <p>
          <b>Room Price:</b> ₹{Number(form.room_price || 0).toFixed(2)}
        </p>

        <p><b>Add-ons:</b></p>
        <ul className="list-disc ml-5">
          {addOns.length ? (
            addOns.map((a, i) => (
              <li key={i}>
                {a.name} × {a.qty} — ₹{a.price}
              </li>
            ))
          ) : (
            <li>None</li>
          )}
        </ul>

        {/* <p><b>Kitchen Orders:</b></p>
        <ul className="list-disc ml-5">
          {kitchenOrders.length ? (
            kitchenOrders.map((k, i) => (
              <li key={i}>
                {k.item_name} × {k.quantity} — ₹{k.price}
              </li>
            ))
          ) : (
            <li>None</li>
          )}
        </ul> */}

        <p>
          <b>Discount:</b> ₹{Number(form.discount || 0).toFixed(2)}
        </p>

        <p>
          <b>Subtotal:</b> ₹{subtotal.toFixed(2)}
        </p>

        {gstIncluded && (
          <p>
            <b>GST (18%):</b> ₹
            {((subtotal - (form.discount || 0)) * GST_RATE).toFixed(2)}
          </p>
        )}

        <hr className="my-2 border-gray-300" />

        <p className="flex justify-between">
          <b>Total Amount:</b>
          <span>₹{Number(totalAmount || 0).toFixed(2)}</span>
        </p>

        <p className="flex justify-between text-green-600 font-medium">
          <b>Advance Paid:</b>
          <span>- ₹{Number(advancePaid || 0).toFixed(2)}</span>
        </p>

        <hr className="my-2 border-gray-300" />

        <p className="flex justify-between text-lg font-bold text-red-600">
          <span>Balance Amount:</span>
          <span>₹{Number(balanceAmount || 0).toFixed(2)}</span>
        </p>
      </div>

      <button
        onClick={() =>
          generateInvoicePDF({
            selectedBill,
            form,
            gstIncluded,
            GST_RATE,
            calculateSubtotal,
            totalAmount,
            advancePaid,
            balanceAmount,
            formatIST,
          })
        }
        className="mt-4 w-full py-2 bg-[#0A1A2F] text-white rounded-lg hover:bg-[#14273F]"
      >
        Download Invoice (PDF)
      </button>
    </div>
  );
}
