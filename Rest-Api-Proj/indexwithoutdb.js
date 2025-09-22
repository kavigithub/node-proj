let express = require("express");
//create instance of app;
let app = express();
let PORT = 8000;
const USERS_MOCK_DATA = require("./MOCK_DATA.json");
const mongoose = require("mongoose");

//to update this mock json we need  fs module
let fs = require("fs");
const { log } = require("console");
const { type } = require("os");

//u got undefined while posting the data request "const body = req.body;"
//to reslove this problem we used middleware
app.use(express.urlencoded({extended:false}));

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
     ip_address: {
        type: String
    }
});

//create model for mongoose
const User = mongoose.model("user", userSchema);

//mongoose connection, db name: youtube-app-1
mongoose.connect("mongodb://127.0.0.1:27017/youtube-app-1")
.then(() => console.log("mongodb connected"))
.catch((err) => console.error("getting error while connect mongo", err))

//SSR ..we need to send html
app.get("/users", (req, res) => {
  let html = `<ul>
    ${USERS_MOCK_DATA.map(
      (user) => `<li id=${user.id}>${user.first_name}</li>`
    ).join("")}
    </ul>`;
  res.send(html);
});

//REST
app.get("/api/users", (req, res) => {
  res.json(USERS_MOCK_DATA);
});

//query pass apan particula id get karna delete edit
app.route("/api/users/:id").get((req, res) => {
    const getId = Number(req.params.id);
    console.log("getId",getId)
    const getUser = USERS_MOCK_DATA.find((user) => user.id === getId);
    console.log("getUser",getUser)
    if(!getUser){
        res.status(404).json({message: "user id not found"})
    }
    res.send(getUser)
}).patch((req, res) => {
const body = req.body;    
const getId = Number(req.params.id);
const idx = USERS_MOCK_DATA.findIndex((user) => user.id === getId);
USERS_MOCK_DATA[idx] = {...USERS_MOCK_DATA[idx], ...body};

//update
fs.writeFile("./MOCK_DATA.json", JSON.stringify(USERS_MOCK_DATA), (err) =>{
    if(err){
        return res.status(500).json({staus: "error", message: "failed to save"});
    }
    return res.status(200).json({status: "user updated successfull", updatedUser: USERS_MOCK_DATA[idx]})
})

}).delete((req, res) => {
   const getId = Number(req.params.id);
   const idx = USERS_MOCK_DATA.findIndex((user) => user.id === getId);
   // id not found → don't splice
   /* Then splice(-1, 1) deletes the last element of the array — that’s why 500, 499, 498… keep disappearing when you request /users/1000. */
   if(idx === -1) {
    return res.status(404).json({status: 'error', message: 'user id not found'});
   }
   const deletedUser = USERS_MOCK_DATA.splice(idx,1)[0];

   fs.writeFile("./MOCK_DATA.json", JSON.stringify(USERS_MOCK_DATA), (err) => {
        if(err){
           return res.status(500).json({staus: "error", message: "failed to save"});
        }
            return res.status(200).json({ status: 'success', deleted: deletedUser });
        
   })
});

//POST
app.post("/api/users", (req, res) => {
  const body = req.body;
  if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.ip_address) {
    return res.status(400).json({message: "All fields are required"});
  } 

  USERS_MOCK_DATA.push({ ...body, id: USERS_MOCK_DATA.length + 1});
  console.log(USERS_MOCK_DATA);
  fs.writeFile(
    "./MOCK_DATA.json",
    JSON.stringify(USERS_MOCK_DATA),
    (data, err) => {
      if (err){
            return res.status(500).json({ staus: "error", message: "failed to save" });
      }
            return res.status(201).json({status: "success", id: USERS_MOCK_DATA.length});
    }
  );

});

app.listen(PORT, () => {
  console.log(`App server start on ${PORT}`);
});
