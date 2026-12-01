const express = require("express");
const requestRouter = express.Router({caseSensitive:true});
const {userAuth} = require("../middlewares/auth");

requestRouter.post("/sendConnectionRequest", userAuth, async (req,res)=>{
    const user = req.user;

    res.status(200).send(user.firstName + " sent the connection request!!!!!!!!");
})


module.exports = {requestRouter};
