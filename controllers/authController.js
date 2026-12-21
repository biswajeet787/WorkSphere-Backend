const bcrypt=require("bcryptjs");
const User = require("../models/user");
const jwt=require("jsonwebtoken")

// Register user
const userRegistration=async(req,res)=>{
    try {
        const {name,email,password}=req.body;
        const hashPassword=await bcrypt.hash(password,10);        

        const user=await User.create({name,email,password:hashPassword})
        
        res.status(201).json({
            message:"User Registered sucessfully",
            user
        })

    } catch (error) {
        res.status(500).send(error.message)

    }
}

// Login authentication and create token
const loginUser=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email});

        if (!user) {
            return res.status(400).send("user not found")
        }

        const isPassMatched=await bcrypt.compare(password,user.password);

        if(!isPassMatched){
            return res.send("you have entered wrong credintial")
        }

        const token=await jwt.sign({userId:user._id},process.env.jwtPassword,{expiresIn:"2d"})

        res.status(200).json({
            message:"login successfull",
            user,
            token
        })

    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports={userRegistration,loginUser}