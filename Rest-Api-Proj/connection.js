const mongoose = require("mongoose");
//mongoose connection, db name: youtube-app-1
/* mongoose.connect("mongodb://127.0.0.1:27017/youtube-app-1")
.then(() => console.log("mongodb connected"))
.catch((err) => console.error("getting error while connect mongo", err)); */

async function connectMongoDB(paramsUrl) {
    return mongoose.connect(paramsUrl)
}

module.exports = {
    connectMongoDB
};