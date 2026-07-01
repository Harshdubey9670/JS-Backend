import dotenv from "dotenv";
import { DB_NAME } from "./constants.js";
import connectDB from "./db/index.js";
import app from "./app.js";

dotenv.config({
    path: './.env'
});

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at port: ${process.env.PORT || 8000}`);
    });
})
.catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
});// import { configDotenv } from "dotenv";
// import mongoose from "mongoose";
// import { DB_NAME } from "./contant";
// import express from "express"
// import { configDotenv } from "dotenv";

// // const app=express()
// ;( async()=>{
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//         app.on("error",(error)=>{
//             console.error("Error: ",error)
//             throw error
//         })
//         app.listen(process.env.MONGODB_URL,()=>{
//             console.log(`App id listen on port ${process.env.PORT}`)
//         })

//     } catch (error) {
//         console.error("Error: ",error)
//         throw new error
//     }

// })()