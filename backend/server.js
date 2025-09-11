const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const leadRoutes = require("./routes/leads");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/leads", leadRoutes);

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB connection error", err));

app.listen(8000, () => console.log("Server running on port 8000"));
