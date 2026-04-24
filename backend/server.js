const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DB connect
require("./db");

// Routes
const employeeRoutes = require("./routes/employeeRoutes");

app.use("/api/employees", employeeRoutes);

app.listen(5002, () => {
  console.log("Server running on port 5002");
});