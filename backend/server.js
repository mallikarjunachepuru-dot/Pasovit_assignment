import express from "express";
import path from 'path'
import cookieParser from "cookie-parser";
import { connectDB } from "./lib/db.js";

import userRoutes from "./routes/user.route.js";
import { ENV } from "./lib/env.js";

const app = express();

const PORT = ENV.PORT || 4500;

const __dirname=path.resolve()

app.use(express.json({limit:"5mb"}));
app.use(cookieParser())

app.use("/api/auth", userRoutes);

if(ENV.NODE_ENV==="production"){
  app.use(express.static(path.join(__dirname,"/frontend/dist")))

  app.get("*",(req,res)=>{
    res.sendFile(path.resolve(__dirname,"/frontend","dist","index.html"))
  })
}

app.listen(PORT, () => {
  connectDB();
  console.log("Server is running on PORT ,", PORT);
});
