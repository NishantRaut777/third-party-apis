import express from "express"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import { apiRoutes } from "./routes/api.route.js";

const app = express();

dotenv.config();

app.use(bodyParser.json())

app.use("/api", apiRoutes)


app.listen(process.env.PORT, ()=> {
    console.log(`server is running on port ${process.env.PORT}`)
})



