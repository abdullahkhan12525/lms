import express  from "express";
import mainRouter from "./Routers/mainRouter.js";
import cors from "cors"

let app = express()
app.use(express.json()); 
app.use(cors())

app.use("/api" , mainRouter )


export default app