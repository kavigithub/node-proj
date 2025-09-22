let express = require("express");
//create instance of app;
let app = express();
let PORT = 8000;
let userRouter = require("./routes/user");
const {connectMongoDB} = require("./connection");
const {logReqRes} = require("./middlewares");

//u got undefined while posting the data request "const body = req.body;"
//to reslove this problem we used middleware
app.use(express.urlencoded({extended:false}));

//to connect mongoDb
connectMongoDB("mongodb://127.0.0.1:27017/youtube-app-1")
.then(() => console.log("MOngoDB connected"))
.catch((err) => console.error("something went wrong"));

app.use("/api/users", userRouter);

app.use(logReqRes("log.txt"))

app.listen(PORT, () => {console.log(`App server start on ${PORT}`);});
