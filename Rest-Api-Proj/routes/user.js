const express = require("express");
const {handleGetAllUsers, handleGetUserById, handlePatchUserById, handleDeleteUserById, handleCreateNewUser} = require("../controllers/user");

const router = express.Router();

/* //REST
router.get("/", handleGetAllUsers);
//POST
router.post("/", handleCreateNewUser);
 */
router.route("/").get(handleGetAllUsers).post(handleCreateNewUser);

//query pass apan particula id get karna delete edit
router.route("/:id")
.get(handleGetUserById)
.patch(handlePatchUserById)
.delete(handleDeleteUserById);


module.exports = router;