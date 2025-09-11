import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { toast } from "react-toastify";
import { createLead, updateLead, getLeads } from "../api";

export default function LeadForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // if id exists → edit mode
  const isEdit = Boolean(id);

  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
  });

  const [loading, setLoading] = useState(false);

  // Load existing lead if editing
  useEffect(() => {
    async function fetchLead() {
      if (isEdit) {
        try {
          const allLeads = await getLeads();
          const existing = allLeads.find((l) => l._id === id);
          if (existing) setLead(existing);
          else toast.error("Lead not found");
        } catch (err) {
          toast.error("Failed to load lead details");
        }
      }
    }
    fetchLead();
  }, [id, isEdit]);

  function handleChange(e) {
    setLead({ ...lead, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, email, phone, company, status } = lead;

    // Required check
    if (!name || !email || !phone || !company || !status) {
      return toast.error("Please fill all fields");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return toast.error("Please enter a valid email address");
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      return toast.error("Phone number must be exactly 10 digits");
    }

    setLoading(true);
    try {
      if (isEdit) {
        await updateLead(id, lead);
        toast.success("Lead updated successfully");
      } else {
        await createLead(lead);
        toast.success("Lead created successfully");
      }
      navigate("/"); // go back to list
    } catch (err) {
      if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error(err.message || "Failed to save lead");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto space-y-5"
    >
      <h2 className="text-xl font-semibold text-gray-700">
        {isEdit ? "Edit Lead" : "Add New Lead"}
      </h2>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          name="name"
          placeholder="Enter name"
          value={lead.name}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          name="email"
          type="email"
          placeholder="Enter email"
          value={lead.email}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Phone <span className="text-red-500">*</span>
        </label>
        <input
          name="phone"
          type="tel"
          placeholder="Enter phone number"
          value={lead.phone}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Company */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Company <span className="text-red-500">*</span>
        </label>
        <input
          name="company"
          placeholder="Enter company"
          value={lead.company}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Status <span className="text-red-500">*</span>
        </label>
        <select
          name="status"
          value={lead.status}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Converted</option>
          <option>Lost</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 justify-end pt-3">
        <button
          type="button"
          onClick={() => navigate("/")}
          disabled={loading}
          className="px-4 py-2 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <CircularProgress size={18} color="inherit" />
              Saving...
            </>
          ) : (
            "Save"
          )}
        </button>
      </div>
    </form>
  );
}
