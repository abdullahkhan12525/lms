import express from "express";
import dotenv from "dotenv"
import Stripe from "stripe";
import { connectAccount, createOnBoarding, payAmount } from "../controllers/paymentController.js";
import { authMiddleAware } from "../middleawares/authMiddleAware.js";

let stripeRouter = express.Router() 
dotenv.config()


// for student pay
stripeRouter.post("/create/checkout-url" ,authMiddleAware  ,payAmount )

stripeRouter.post("/create/connect-account" ,connectAccount )



stripeRouter.post("/create/create-onboarding-link" ,createOnBoarding )









stripeRouter.get("/success" , (req,res)=>{
res.send(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Payment Success</title>
    <style>
      body { font-family: sans-serif; text-align: center; padding-top: 50px; background: #f4f4f9; }
      .card { background: white; padding: 30px; border-radius: 8px; display: inline-block; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
      h1 { color: #28a745; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Payment Successful!</h1>
      <p>Thank you for your transaction.</p>
    </div>
  </body>
  </html>
`);


})



stripeRouter.get("/cancel" , (req,res)=>{
    res.send("payment faild")
})

export default stripeRouter