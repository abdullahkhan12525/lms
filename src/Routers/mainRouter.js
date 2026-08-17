
import express  from "express";
import authRouter from "./authRouter.js";
import stripeRouter from "./stripeRouter.js";
import courseRouter from "./courseRouter.js";
import adminRouter from "./adminRouter.js";


let mainRouter   = express()

mainRouter.use("/auth" ,  authRouter  )
mainRouter.use("/admin" ,  adminRouter  )
mainRouter.use("/course" ,  courseRouter  )
mainRouter.use("/stripe" ,  stripeRouter  )


export default mainRouter