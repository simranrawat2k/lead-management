import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getLeads, deleteLead } from "../api";
import {
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  CircularProgress,
  TextField,
  MenuItem,
} from "@mui/material";

export default function LeadList({ onCountsChange }) {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const navigate = useNavigate();
async function loadLeads() {
  setLoading(true);
  try {
    const data = await getLeads();
    setLeads(data);
    setFilteredLeads(data); 

    // Calculate counts for dashboard
    const total = data.length;
    const converted = data.filter((l) => l.status === "Converted").length;
    const lost = data.filter((l) => l.status === "Lost").length;

    // Update parent or state with counts
    if (onCountsChange) onCountsChange({ total, converted, lost });
  } catch (error) {
    console.error("Failed to load leads:", error);
  } finally {
    setLoading(false);
  }
}


  useEffect(() => {
    loadLeads();
  }, []);

  useEffect(() => {
    let result = leads;

    if (search) {
      result = result.filter(
        (l) =>
          l.name?.toLowerCase().includes(search.toLowerCase()) ||
          l.email?.toLowerCase().includes(search.toLowerCase()) ||
          l.phone?.toLowerCase().includes(search.toLowerCase()) ||
          l.company?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((l) => l.status === statusFilter);
    }

    setFilteredLeads(result);
  }, [search, statusFilter, leads]);

  async function confirmDelete() {
    if (deleteId) {
      await deleteLead(deleteId);
      setDeleteId(null);
      setOpenDialog(false);
      loadLeads();
    }
  }

  const statusColors = {
    New: { color: "info", label: "New" },
    Contacted: { color: "warning", label: "Contacted" },
    Qualified: { color: "success", label: "Qualified" },
    Converted: { color: "secondary", label: "Converted" },
    Lost: { color: "error", label: "Lost" },
    Default: { color: "default", label: "Unknown" },
  };

  return (
    <div className="p-4">
      {/* Search + Filter Card */}
      <div className="bg-white rounded-lg shadow p-4 mb-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Left: Search + Status */}
        <div className="flex flex-col md:flex-row gap-3 flex-1">
          <TextField
            size="small"
            variant="outlined"
            placeholder="🔍 Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <TextField
            select
            size="small"
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="min-w-[200px] flex-1 md:flex-none"
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="New">New</MenuItem>
            <MenuItem value="Contacted">Contacted</MenuItem>
            <MenuItem value="Qualified">Qualified</MenuItem>
            <MenuItem value="Converted">Converted</MenuItem>
            <MenuItem value="Lost">Lost</MenuItem>
          </TextField>
        </div>

        {/* Right: Buttons */}
        <div className="flex gap-3 justify-end flex-col sm:flex-row">
          <Button
            variant="outlined"
            onClick={() => {
              setSearch("");
              setStatusFilter("All");
            }}
          >
            Reset
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={() => navigate("/add")}
          >
            + Add Lead
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow relative">
        {loading ? (
          <div className="flex justify-center items-center p-10">
            <CircularProgress />
          </div>
        ) : (
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Phone</th>
                <th className="p-3 border">Company</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((l, i) => (
                <tr key={l._id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-3 border">{i + 1}</td>
                  <td className="p-3 border font-medium">{l.name}</td>
                  <td className="p-3 border">{l.email || "-"}</td>
                  <td className="p-3 border">{l.phone || "-"}</td>
                  <td className="p-3 border">{l.company}</td>
                  <td className="p-3 border">
                    <Chip
                      label={
                        statusColors[l.status]?.label || l.status || "Unknown"
                      }
                      color={statusColors[l.status]?.color || "default"}
                      variant="outlined"
                      size="small"
                    />
                  </td>
                  <td className="p-3 border text-center flex gap-2 justify-center">
                    <button
                      onClick={() => navigate(`/edit/${l._id}`)}
                      className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md border"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => {
                        setDeleteId(l._id);
                        setOpenDialog(true);
                      }}
                      className="px-2 py-1 text-xs bg-gray-100 hover:bg-red-100 text-red-600 rounded-md border border-red-400"
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-4 text-center text-gray-500">
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this lead? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
