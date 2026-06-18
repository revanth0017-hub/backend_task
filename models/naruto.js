const mongoose = require("mongoose");

const narutoSchema = new mongoose.Schema({
    characterId: {
        type: Number,
        unique: true,
    },
    name: {
        type: String,
        required: true,
    },
    images: {
        type: [String],
        default: [],
    },
    jutsu: {
        type: [String],
        default: [],
    },
    natureType: {
        type: [String],
        default: [],
    }
});

module.exports = mongoose.model("Naruto", narutoSchema);