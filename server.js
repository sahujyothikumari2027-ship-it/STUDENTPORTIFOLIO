const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const studentRoutes = require("./routes/studentROUTES");

const app = express();

app.use(cors());
app.use(express.json());

// static frontend
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/studentPortfolioDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// API routes
app.use("/students", studentRoutes);

// homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(3000, () => console.log("Server running on port 3000"));