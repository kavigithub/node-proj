const User = require("../models/user")

async function handleGetAllUsers(req, res) {
     const allDBUser = await User.find({});  
    return res.json(allDBUser);
}

async function handleGetUserById(req, res) {
    const getUser = await User.findById(req.params.id);
    if(!getUser){
        res.status(404).json({message: "user id not found"})
    }
    return res.json(getUser)
}

async function handlePatchUserById(req, res) {
    await User.findByIdAndUpdate(req.params.id, {
        lastName: "Swan"
    });
    return res.status(200).json({message: "User update successfully"})
}

async function handleDeleteUserById(req, res) {
    await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({message: "User delete successfully"})
}

async function handleCreateNewUser(req, res) {
    const body = req.body;
  if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.ip_address) {
    return res.status(400).json({message: "All fields are required"});
  } 

  //user ko create karega by using mongoose
  let result = await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    ipAddress: body.ip_address
  });
  console.log(result);

  return res.status(201).json({status: "success"})
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handlePatchUserById,
  handleDeleteUserById,
  handleCreateNewUser 
}