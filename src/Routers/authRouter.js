import express from "express"
import e from "express"
import { login, signup, verifyOtp } from "../controllers/authController.js"


let authRouter = express.Router()

authRouter.post("/signup" ,signup )
authRouter.post("/login" ,login )
authRouter.post("/verify-otp" ,verifyOtp )



export default authRouter 