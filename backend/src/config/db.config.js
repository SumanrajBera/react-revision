import mongoose from "mongoose";

export const connectToDB = async() => {
    await mongoose.connect("mongodb://localhost:27017/react-revise")
    console.log("Connected To DB")
}