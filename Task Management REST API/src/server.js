
require("dotenv").config();

const app = require("./app");
const db = require("./config/db");

const PORT = process.env.PORT || 3000;

async function startServer() {

    try {

        // Check database connection
        const connection = await db.getConnection();

        console.log("MySQL connected successfully!");

        connection.release();

        // Start Express server
        app.listen(PORT, () => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });

    } catch (error) {

        console.error("Database connection failed:", error.message);

        process.exit(1);
    }
}

startServer();
