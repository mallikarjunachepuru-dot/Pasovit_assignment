import mongoose from "mongoose"
import { ENV } from "./env.js"


export const connectDB=async(req,res)=>{
    try {
        const conn=await mongoose.connect(ENV.MONGO_URI)
        console.log("MongoDb is connected: ",conn.connection.host)
        
    } catch (error) {
        console.log("Error in mongoDb connection: ",error.message)
        process.exit(1)
    }
}