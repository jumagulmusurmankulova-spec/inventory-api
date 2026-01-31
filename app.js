require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();

connectDB();

app.use(express.json());
app.use("/api/inventory", inventoryRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
