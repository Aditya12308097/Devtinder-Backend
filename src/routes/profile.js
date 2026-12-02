const express = require("express");
const {userAuth} = require("../middlewares/auth");
const profileRouter = express.Router();
const {User} = require("../models/userSchema");
const {validatePatchData} = require('../utils/validateData');
const validator = require("validator");
const bcrypt = require("bcrypt");

profileRouter.get("/profile/view", userAuth, async (req,res)=>{
    try{
        const user = req.user;
        res.status(200).send(user);
    }catch(err){
        res.status(400).send("Error: "+err.message);
    }
})


profileRouter.patch("/profile/update",userAuth,async (req,res)=>{
    //1. first we have to validate the data , weather data is correct or not 
    try{   
        if(!validatePatchData(req)){
            throw new Error("Invalid Edit data!!!!!!!");
        }

        const data = req.body;
        const loggedInUser = req.user;
        const updatedData = await User.findByIdAndUpdate({_id: loggedInUser._id},data,{
            returnDocument:"after",
            runValidators : true
        });

        res.json({
            message : `${updatedData.firstName}, your profile has been updated!!!!`,
            data : updatedData
        });

    }catch(err){
        res.status(400).send("Error: "+err.message);
    }

});

profileRouter.patch("/profile/update/password",userAuth,async(req,res)=>{
    try{
        const newPassword = req.body.newPassword;
        if(!validator.isStrongPassword(newPassword)){
            throw new Error("Password is not strong enough!!!!!!!");
        }
        const loggedInUser = req.user;

        const isSamePassword = await bcrypt.compare(newPassword,loggedInUser.password);
        if(isSamePassword){
            throw new Error("Try new Password!!!!!!!");
        }

        const hashPassword = await bcrypt.hash(newPassword,10);

        loggedInUser.password = hashPassword;

        await loggedInUser.save();
        res.cookie("token","",{
            expires : new Date(Date.now())
        });
        res.status(200).send("Password Updated Successfully!!!!!, Now Login Again with new Password!!!!!!");
    }catch(err){
        res.status(400).send("Error: "+err.message);
    }

});





module.exports = {profileRouter};
