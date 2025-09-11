import axios from "axios";

const BASE = "http://localhost:8000/api/leads";

export async function getLeads() {
  try {
    const res = await axios.get(BASE);
    return res.data;
  } catch (err) {
    throw err; 
  }
}

export async function createLead(data) {
  try {
    const res = await axios.post(BASE, data);
    return res.data;
  } catch (err) {
    throw err;
  }
}

export async function updateLead(id, data) {
  try {
    const res = await axios.put(`${BASE}/${id}`, data);
    return res.data;
  } catch (err) {
    throw err; 
  }
}

export async function deleteLead(id) {
  try {
    const res = await axios.delete(`${BASE}/${id}`);
    return res.data;
  } catch (err) {
    throw err; 
  }
}
