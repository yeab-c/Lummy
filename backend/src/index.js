import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";
import userRoutes from "./routes/userRoutes.js"
import playlistRoutes from "./routes/playlistRoutes.js"
import songRoutes from "./routes/songRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1", userRoutes);
app.use("/api/v1", playlistRoutes);
app.use("/api/v1", songRoutes);

// Error handling middleware
app.use(errorHandler);

// test database connection
app.get("/test-db", async (req, res) => {
    console.log("Testing database connection...");
    const result = await pool.query("SELECT current_database()");
    console.log("end");
    res.send(`The db name is ${result.rows[0].current_database}`);
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

