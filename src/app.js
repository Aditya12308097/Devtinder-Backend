const express = require("express");
const {connectDB} = require("./config/database");
const app = express();
const cookieparser = require("cookie-parser");


const {authRouter} = require("./routes/auth");
const {profileRouter} = require("./routes/profile");
const {requestRouter} = require("./routes/request");

app.use(express.json()); //it will convert the json data into js objects so that our server is able to read what is being sent
app.use(cookieparser());


app.use('/',authRouter);
app.use('/',profileRouter);
app.use('/',requestRouter);


connectDB().then(()=>{
    console.log("Connected to Database Successfully!!!!!!");
    app.listen(3000,()=>{
    console.log("Server is listening on port 3000!!!");
    });
})
.catch((err)=>{         
    console.error("Some Error Ocurred!!!! " + err);
})

