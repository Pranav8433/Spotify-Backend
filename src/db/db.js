import mongoose from "mongoose";

export async function connectDB(){
    await mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("DB connected successfully");
    })
    .catch((err)=>{
        console.log("Error connecting db ",err);
    })
}