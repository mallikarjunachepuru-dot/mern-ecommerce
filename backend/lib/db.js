import mongoose from "mongoose"

export const connectDB=async(req,res)=>{
    try {
        const conn=await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDb is connected: ",conn.connection.host)
        
    } catch (error) {
        console.log("Error conneing to MONGODB: ",error.message)
        process.exit(1)
    }
}