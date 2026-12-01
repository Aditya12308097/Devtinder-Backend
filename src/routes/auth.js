const express = require("express");
const {validateSignupData} = require("../utils/validateData");

const bcrypt = require("bcrypt");
const validator = require("validator");
const {User} = require("../models/userSchema");
const {userAuth} = require("../middlewares/auth");

const authRouter  = express.Router({caseSensitive : true}); // it will treat Foo and foo as different routes

authRouter.post("/signup",async (req,res)=>{

    try{
        const {firstName,lastName, emailID,password} = req.body;
        validateSignupData(req); 
        const passwordHash = await bcrypt.hash(password,10);

        const user = new User({
            firstName,
            lastName,
            emailID,
            password : passwordHash
        });
        await user.save();
        res.status(200).send("Data Saved Successfully!!!!");
    }catch(err){
        res.status(400).send("Something went wrong!!!!!!!  "+err.message);
    }
});

authRouter.post("/login",async (req,res)=>{
    try{
        const {email,password} = req.body;
        if(!validator.isEmail(email)){
            throw new Error("Please enter a valid Email ID!!!!!");
        }
        //check whether account exists
        const user = await User.findOne({emailID : email});
        if(!user){
            throw new Error("Register Yourself to proceed further!!!!!!");
        }

        const isValidPassword = await user.validatePassword(password);

        if(!isValidPassword){
            throw new Error("Invalid Email or Password!!!!");
        }

        //we want to introduce cookies here , so that we don't need to verify that you are the valid user or not again and again
        const token = await user.getJWT();
        res.cookie("token",token,{
            expires : new Date(Date.now() + 36000),
            httpOnly : true //it will work on http protocol only
        });

        res.status(200).send("Logged In Successfully!!!!!!!");

    }catch(err){
        res.status(400).send("Login Failed: "+err.message);
    }
});


authRouter.post("/logout",async (req,res)=>{
      res.cookie("token","",{
        expires : new Date(Date.now())
      })
      res.send("Logout Successfully!!!!!!");
})



module.exports = {authRouter};