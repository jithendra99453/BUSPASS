const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    studentId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true },
    collegeName: { type: String, required: true },
    age: { type: Number, required: true },
    currentYear: { type: String, required: true },
    branch: { type: String, required: true },
    gender: { type: String, required: true },
    startJunction: { type: String, required: true },
    destination: { type: String, required: true },
    photoUrl: { type: String }, // Path to uploaded photo
    currentPlan: {
        startDate: { type: Date },
        expireDate: { type: Date },
        route: { type: String } // e.g., "Start - Destination"
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
