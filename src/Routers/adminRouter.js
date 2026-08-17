import express  from "express" ;
import { createFirstAdmin } from "../controllers/createFirstAdmin.js";
import { authMiddleAware } from "../middleawares/authMiddleAware.js";
import { adminMiddleAware } from "../middleawares/adminMiddleaware.js";
import { createTrainer } from "../controllers/createTrainer.js";

let adminRouter = express.Router()


adminRouter.post("/create-first-admin" , createFirstAdmin)
adminRouter.post("/create-trainer" ,authMiddleAware ,   adminMiddleAware , createTrainer)


export default adminRouter