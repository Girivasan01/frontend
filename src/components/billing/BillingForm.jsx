export default function BillingForm({
  form,
  setForm,
  gstIncluded,
  setGstIncluded,
  menuItems,
  availableAddOns,
}) {
  const handleFormChange = (field, value, index, type) => {
    if (type === "add_on") {
      const newAddOns = [...form.add_ons];
      newAddOns[index][field] = value;
      setForm({ ...form, add_ons: newAddOns });
    } else if (type === "kitchen") {
      const newKitchen = [...form.kitchen_orders];
      newKitchen[index][field] = value;
      setForm({ ...form, kitchen_orders: newKitchen });
    } else {
      setForm({ ...form, [field]: value });
    }
  };

  const removeAddOn = (index) => {
    const newAddOns = [...form.add_ons];
    newAddOns.splice(index, 1);
    setForm({ ...form, add_ons: newAddOns });
  };

  const removeKitchenOrder = (index) => {
    const newKitchen = [...form.kitchen_orders];
    newKitchen.splice(index, 1);
    setForm({ ...form, kitchen_orders: newKitchen });
  };

  return (
    <div className="flex-1 bg-gray-50 p-6 rounded-xl space-y-4 overflow-auto max-h-[80vh]">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-[#0A1A2F] text-lg">Edit Bill</h3>
      </div>

      {/* GST */}
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-gray-700">GST:</label>
        <select
          value={gstIncluded ? "with" : "without"}
          onChange={(e) => setGstIncluded(e.target.value === "with")}
          className="border rounded-lg p-1 text-sm"
        >
          <option value="with">With GST</option>
          <option value="without">Without GST</option>
        </select>
      </div>

      {/* Room Price & Discount */}
      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-sm font-medium text-gray-700">
            Room Price
          </label>
          <input
            type="number"
            value={form.room_price}
            onChange={(e) =>
              handleFormChange("room_price", Number(e.target.value))
            }
            className="w-full border rounded-lg p-2 text-sm"
          />
        </div>
        <div className="flex-1">
          <label className="text-sm font-medium text-gray-700">Discount</label>
          <input
            type="number"
            value={form.discount}
            onChange={(e) =>
              handleFormChange("discount", Number(e.target.value))
            }
            className="w-full border rounded-lg p-2 text-sm"
          />
        </div>
      </div>

      {/* Add-ons */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Add-ons
        </label>
        {form.add_ons.map((a, i) => (
          <div key={i} className="flex gap-2 items-center">
            <select
              value={a.name}
              onChange={(e) => {
                const selected = availableAddOns.find(
                  (addon) => addon.name === e.target.value
                );

                const updated = [...form.add_ons];
                updated[i] = {
                  name: selected?.name || "",
                  qty: 1,
                  price: selected?.price || 0,
                };

                setForm({ ...form, add_ons: updated });
              }}
              className="flex-1 border rounded-lg p-2 text-sm"
            >
              <option value="">Select Add-on</option>
              {availableAddOns
                .filter(
                  (addon) =>
                    !form.add_ons.some(
                      (existing, idx) =>
                        existing.name === addon.name && idx !== i
                    )
                )
                .map((addon) => (
                  <option key={addon.id} value={addon.name}>
                    {addon.name} — ₹{addon.price}
                  </option>
                ))}
            </select>

            <input
              type="number"
              min="1"
              value={a.qty}
              onChange={(e) =>
                handleFormChange("qty", Number(e.target.value), i, "add_on")
              }
              className="w-16 border rounded-lg p-2 text-sm"
            />

            <input
              type="number"
              value={a.price}
              readOnly
              className="w-20 border rounded-lg p-2 text-sm bg-gray-100"
            />

            <button
              onClick={() => removeAddOn(i)}
              className="px-2 py-1 text-white bg-red-500 rounded-lg hover:bg-red-600 text-sm"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          onClick={() =>
            setForm({
              ...form,
              add_ons: [...form.add_ons, { name: "", qty: 1, price: 0 }],
            })
          }
          className="px-3 py-1 bg-[#0A1A2F] text-white rounded-lg hover:bg-[#14273F] text-sm w-fit"
        >
          + Add Add-on
        </button>
      </div>

      {/* Kitchen Orders */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Kitchen Orders
        </label>
        {form.kitchen_orders.map((k, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <select
              value={k.item_name}
              onChange={(e) => {
                const selected = menuItems.find(
                  (item) => item.name === e.target.value
                );

                const updated = [...form.kitchen_orders];
                updated[i] = {
                  ...updated[i],
                  item_name: selected?.name || "",
                  price: selected?.price || 0,
                };

                setForm({ ...form, kitchen_orders: updated });
              }}
              className="flex-1 border rounded-lg p-1 text-sm"
            >
              <option value="">Select Item</option>
              {menuItems.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name} — ₹{item.price}
                </option>
              ))}
            </select>

            <input
              type="number"
              value={k.quantity}
              onChange={(e) =>
                handleFormChange(
                  "quantity",
                  Number(e.target.value),
                  i,
                  "kitchen"
                )
              }
              className="w-16 border rounded-lg p-1 text-sm"
            />
            <input
              type="number"
              value={k.price}
              onChange={(e) =>
                handleFormChange("price", Number(e.target.value), i, "kitchen")
              }
              className="w-20 border rounded-lg p-1 text-sm"
            />
            <button
              onClick={() => removeKitchenOrder(i)}
              className="px-2 text-white bg-red-500 rounded-lg hover:bg-red-600 text-sm"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          onClick={() =>
            setForm({
              ...form,
              kitchen_orders: [
                ...form.kitchen_orders,
                { item_name: "", quantity: 1, price: 0 },
              ],
            })
          }
          className="px-2 py-1 bg-[#0A1A2F] text-white rounded-lg hover:bg-[#14273F] text-sm"
        >
          + Add Item
        </button>
      </div>
    </div>
  );
}