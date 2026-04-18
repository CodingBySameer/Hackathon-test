import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGO_DB_URL;

if (!MONGODB_URL) {
    throw new Error("❌ Please define MONGO_DB_URL in environment variables");
}

// Global cache (for Next.js hot reload issue fix)
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

const DbConnection = async () => {
    // If connection already exists
    if (cached.conn) {
        console.log("✅ Using cached connection");
        return cached.conn;
    }

    // If no promise exists, create one
    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URL, {
            bufferCommands: false,
        }).then((mongooseInstance) => {
            console.log("🚀 New MongoDB connection established");
            return mongooseInstance;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        cached.promise = null;
        throw error;
    }

    return cached.conn;
};

export default DbConnection;
