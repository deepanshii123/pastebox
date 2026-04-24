import mongoose, { mongo } from "mongoose";
import { DB_NAME } from "../constant.js";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try { 
    // await mongoose.connect(
    //   "mongodb+srv://Tashu:Tashu123@cluster0.j2davcn.mongodb.net/?appName=Cluster0",
    // );
    await mongoose.connect("mongodb://127.0.0.1:27017")
    // await mongoose.connect(process.env.MONGODB_URL)
    // const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
    console.log("YO");
    // console.log(`MongoDB connected at host: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
export default connectDB;
