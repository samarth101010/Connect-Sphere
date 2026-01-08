import express from "express";
import { createServer } from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    try {
        // Option 1: Local MongoDB (recommended for development)
        const connectionDb = await mongoose.connect("mongodb://localhost:27017/connectsphere")
        
        // Option 2: MongoDB Atlas (uncomment and update with your credentials)
        // const connectionDb = await mongoose.connect("mongodb+srv://username:password@cluster.mongodb.net/connectsphere")

        console.log(`✅ MongoDB Connected! Host: ${connectionDb.connection.host}`)
        
        server.listen(app.get("port"), () => {
            console.log(`🚀 ConnectSphere Backend running on port ${app.get("port")}`)
        });
    } catch (error) {
        console.error("❌ MongoDB Connection Error:", error.message)
        console.log("\n📝 Solutions:")
        console.log("1. Install MongoDB locally: https://www.mongodb.com/try/download/community")
        console.log("2. Or use MongoDB Atlas: https://www.mongodb.com/cloud/atlas")
        console.log("3. Update connection string in BACKEND/src/app.js\n")
        process.exit(1)
    }
}



start();