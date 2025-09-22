const mongoose = require("mongoose");

//create schema for mongoose
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
     lastName: {
        type: String,
    },
     email: {
        type: String,
        required: true,
        unique: true
    },
     gender: {
        type: String,
        required: true
    },
     ipAddress: {
        type: String
    }
}, {
    timestamps:true
});

//create model for mongoose
const User = mongoose.model("user", userSchema);

//export default User;
module.exports = User;