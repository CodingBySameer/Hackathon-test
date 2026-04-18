import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
    },
    image: {
        type: String,
    },
    role: {
        type: String,
        enum: ["tailor", "admin"],
        default: "tailor",
        required: true,
    }
}, { timestamps: true })

export default mongoose.models.User || mongoose.model('User', UserSchema)