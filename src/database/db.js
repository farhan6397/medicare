const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined in your environment");
        }

        const connection = await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log("MongoDB Connected: " + connection.connection.host);

    } catch (err) {
        console.error("MongoDB connection failed: " + err.message);

        if (err.message.includes("Could not connect to any servers")) {
            console.error(
                "Atlas checklist: add your current IP to Network Access, confirm the cluster is running, and verify the username/password in MONGODB_URI."
            );
        }

        process.exit(1);
    }
}

module.exports = connectDB;
