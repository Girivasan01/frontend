import React, { useState } from "react";
import { toast } from 'react-toastify';

/* ✅ Validation helpers */
const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function CustomerForm({ onSave, onCancel, existing }) {
  const empty = {
    id: null,
    name: "",
    contact: "",
    email: "",
    id_type: "",
    id_number: "",
    id_file: null,
    address: "",
    vehicle_no: "",
    dob: "",
  };


  const [c, setC] = useState(existing || empty);

  const submit = (e) => {
    e.preventDefault();

    // ---------- validations (unchanged) ----------
    if (!c.name.trim()) return toast.warning("Full Name is required");
    if (!c.contact.trim()) return toast.warning("Contact Number is required");
    if (!isValidPhone(c.contact))
      return toast.warning("Enter a valid 10-digit mobile number");

    // ✅ Email validation ONLY if entered
    if (c.email.trim() && !isValidEmail(c.email))
      return toast.warning("Enter a valid email address");

    if (!c.id_type) return toast.warning("Please select ID Proof Type");
    if (!c.id_number.trim()) return toast.warning("ID Number is required");
    // 🔴 REQUIRED: ID Proof
    if (!c.id_file) return toast.warning("ID Proof upload is mandatory");


    // ---------- ✅ FormData ----------
    const formData = new FormData();
    formData.append("name", c.name);
    formData.append("contact", c.contact);
    formData.append("email", c.email || "");
    formData.append("id_type", c.id_type);
    formData.append("id_number", c.id_number);
    formData.append("address", c.address || "");
    formData.append("vehicle_no", c.vehicle_no || "");
    formData.append("dob", c.dob || "");


    // ✅ IMPORTANT: key name must match multer → upload.single("document")
    if (c.id_file) {
      formData.append("document", c.id_file);
    }

    onSave(formData); // 🚀 SEND FORMDATA, NOT OBJECT
    setC(empty);
  };



  return (
    <form
      onSubmit={submit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
    >
      {/* Full Name */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          placeholder="Enter full name"
          value={c.name}
          onChange={(e) => setC({ ...c, name: e.target.value })}
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* Contact Number */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Contact Number <span className="text-red-500">*</span>
        </label>
        <input
          placeholder="10-digit mobile number"
          value={c.contact}
          maxLength={10}
          onChange={(e) =>
            setC({ ...c, contact: e.target.value.replace(/\D/g, "") })
          }
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* Email */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Email (Optional)
        </label>
        <input
          type="email"
          placeholder="example@email.com"
          value={c.email}
          onChange={(e) => setC({ ...c, email: e.target.value })}
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* Date of Birth */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Date of Birth (Optional)
        </label>
        <input
          type="date"
          value={c.dob}
          onChange={(e) => setC({ ...c, dob: e.target.value })}
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* Address */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Address
        </label>
        <input
          placeholder="Enter address"
          value={c.address}
          onChange={(e) => setC({ ...c, address: e.target.value })}
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* ID Proof Type */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          ID Proof Type <span className="text-red-500">*</span>
        </label>
        <select
          value={c.id_type}
          onChange={(e) => setC({ ...c, id_type: e.target.value })}
          className="p-3 rounded-lg border w-full"
        >
          <option value="">Select ID Proof Type</option>
          <option value="Aadhar">Aadhaar Card</option>
          <option value="PAN">PAN Card</option>
          <option value="Passport">Passport</option>
          <option value="Driving License">Driving License</option>
        </select>
      </div>

      {/* Vehicle Number */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Vehicle Number (Optional)
        </label>
        <input
          placeholder="TN 09 AB 1234"
          value={c.vehicle_no}
          onChange={(e) => setC({ ...c, vehicle_no: e.target.value })}
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* ID Number */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          ID Number <span className="text-red-500">*</span>
        </label>
        <input
          placeholder="Enter ID number"
          value={c.id_number}
          onChange={(e) => setC({ ...c, id_number: e.target.value })}
          className="p-3 rounded-lg border w-full"
        />
      </div>

      {/* ID Proof Upload */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          ID Proof Upload <span className="text-red-500">*</span>
        </label>

        <div className="border-2 border-dashed border-gray-300 rounded-xl p-3 hover:border-[#0A1A2F] transition">
          {!c.id_file ? (
            <label className="flex flex-col items-center justify-center cursor-pointer text-gray-500 text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 mb-1 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16V4a1 1 0 011-1h8a1 1 0 011 1v12M7 16l-2 2m0 0l2 2m-2-2h14"
                />
              </svg>

              <span className="text-xs">Click to upload</span>
              <span className="text-[10px] text-gray-400 mt-1">
                JPG, PNG, PDF (Max 5MB)
              </span>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                className="hidden"
                onChange={(e) =>
                  setC({ ...c, id_file: e.target.files[0] || null })
                }
              />
            </label>
          ) : (
            <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 flex items-center justify-center bg-[#0A1A2F] text-white rounded-md text-xs">
                  📄
                </div>
                <div>
                  <p className="text-xs font-medium truncate max-w-[120px]">
                    {c.id_file.name}
                  </p>
                  <p className="text-[10px] text-gray-500">
                    {(c.id_file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setC({ ...c, id_file: null })}
                className="text-red-600 text-xs font-medium hover:underline"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="md:col-span-2 flex justify-end gap-3 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 rounded-lg border"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-[#0A1A2F] text-white"
        >
          Save Customer
        </button>
      </div>
    </form>

  );
}
