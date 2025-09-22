
//SSR ..we need to send html
/* router.get("/", async (req, res) => {
  const allDBUser = await User.find({});  
  let html = `<ul>
    ${allDBUser.map(
      (user) => `<li id=${user.id}>${user.firstName} :: ${user.email}</li>`
    ).join("")}
    </ul>`;
  res.send(html);
}); */

const fs = require("fs");

function logReqRes(fileName){
    return (req, res, next) => {
       fs.appendFile(fileName, `${req.firstName} :: ${req.email}\n`, (err) => {
        next();
       }) 
    }
}

module.exports = {
    logReqRes
}