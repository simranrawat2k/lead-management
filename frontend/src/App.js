import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LeadList from "./components/LeadList";
import LeadForm from "./components/LeadForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";

export default function App() {
  const [counts, setCounts] = useState({ total: 0, converted: 0, lost: 0 });

  return (
    <Router>
      <div className="p-4 space-y-8">
        <ToastContainer position="top-right" autoClose={3000} />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <section className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl shadow-md mb-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">
                        Lead Management
                      </h1>
                      <p className="mt-2 text-gray-600 text-sm md:text-base">
                        Track and manage all your leads efficiently. Filter, edit, and monitor status in one place.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="bg-white px-4 py-3 rounded-lg shadow flex items-center gap-2">
                        <span className="font-semibold text-gray-800">{counts.total}</span>
                        <span className="text-gray-500">Leads</span>
                      </div>
                      <div className="bg-white px-4 py-3 rounded-lg shadow flex items-center gap-2">
                        <span className="font-semibold text-gray-800">{counts.converted}</span>
                        <span className="text-gray-500">Converted</span>
                      </div>
                      <div className="bg-white px-4 py-3 rounded-lg shadow flex items-center gap-2">
                        <span className="font-semibold text-gray-800">{counts.lost}</span>
                        <span className="text-gray-500">Lost</span>
                      </div>
                    </div>
                  </div>
                </section>

              
                <LeadList onCountsChange={setCounts} />
              </>
            }
          />   
          <Route path="/add" element={<LeadForm />} />
          <Route path="/edit/:id" element={<LeadForm />} />
        </Routes>
      </div>
    </Router>
  );
}
