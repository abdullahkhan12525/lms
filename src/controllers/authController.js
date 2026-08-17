import userModel from "../Models/authSchema.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import sendEmail from "../services/nodeMailer.js"



export async function signup(req,res) {
 
try {


    
    let {name , email , password} = req.body 

if(!name || !email  || !password) return res.status(400).json({message: "All fields are required"})

let existingUser = await userModel.findOne({email})

if(existingUser) return res.status(400).json({message: "email already exist"})

let hashPassword = await bcrypt.hash(password , 12)

let otp = Math.floor(100000 + Math.random() * 900000);

let otpExpires = new Date(Date.now() + 5 * 60 * 1000) 

let createUser = await userModel.create({
  name,
  email,
  password: hashPassword,
  otp,
  otpExpires
})

let token = jwt.sign({id : createUser._id} , process.env.SECRET_KEY , {expiresIn:"2d"} )


await sendEmail(email , otp)

res.status(201).json({
    message : `otp sent to  ${email}`,
    data:createUser,
    token
     
})

} 

catch (error) {
    
    res.status(500).json({
        message : error.message
    })
}

}


export async function verifyOtp(req,res) {
  
    try {
        let {otp} = req.body

if(!otp) return res.status(400).json({message: "All is required"})

 

let authorization = req.headers.authorization

if(!authorization) return res.status(400).json({message: "Token not found"})

let userToken =  authorization.split(" ")[1] 

let decoded;

try {
  decoded = jwt.verify(userToken, process.env.SECRET_KEY);
} catch (err) {
  return res.status(400).json({ message: "Invalid token" });
}



let user = await userModel.findById(decoded.id)


if(Number(user.otp)!= Number(otp)) return res.status(400).json({message: "Incorrect otp"})

user.isVerify = true
user.role = "student"
user.otp = null
user.otpExpires = null

await user.save()

res.status(201).json({
    message : "User verified successfully"
})
    } 
    
    catch (error) {
        
        res.status(500).json({
    message : error.message
})
    }


}

export async function login(req,res) {
    
     console.log("REQ BODY:", req.body);
    console.log("CONTENT TYPE:", req.headers["content-type"]);
try {
    
let {email , password} = req.body

if( !email  || !password) return res.status(400).json({message: "All fields are required"})

let user = await userModel.findOne({email})

if(!user) return res.status(400).json({message: "Incorrect email or password"})

if(!user.isVerify)   return res.status(400).json({message: "User is not verified"})

 let decryptedPassword = await bcrypt.compare(password , user.password) 
 
 if(!decryptedPassword) return res.status(400).json({message: "Incorrect email or password"})

 let token = jwt.sign({id:user._id} , process.env.SECRET_KEY , {expiresIn:"2d"})
 
 
res.status(200).json({
  message: "User login successfully",
  token,
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role:user.role
  }
})



}


  catch (error) {
        
        res.status(500).json({
    message : error.message
})
    }

}