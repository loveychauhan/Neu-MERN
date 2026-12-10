import "dotenv/config";
import app from "./app.js";
import connectDb from "./config/db.js";
import cloudinaryUpload from "./config/cloudinary.js";
import { connectPostgres } from "./config/postgreDb.js";

const PORT = process.env.PORT || process.env.port || 8000;

const startServer = async () => {
    try {
        // Existing MongoDB connection
        await connectDb();

        // New PostgreSQL connection
        await connectPostgres();

        // Initialize Cloudinary
        await cloudinaryUpload();

        // Start HTTP server
        app.listen(PORT, () => {
            console.log(`Neu server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();