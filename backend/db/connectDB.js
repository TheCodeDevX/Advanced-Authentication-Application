import chalk from "chalk"
import mongoose from "mongoose";
import 'dotenv/config'
 const successDB = chalk.cyan.underline;
 const errorDB = chalk.red;
 const MongoURI = process.env.MONGO_URI
 
 export const connectDB = async() => {
   try {
    if(!MongoURI) throw new Error("MongoURI not found");
    const conn = await mongoose.connect(MongoURI);
    console.log(successDB(`MongoDB connected successfully at ${conn.connection.host}`))
    if(!conn) throw new Error("Connection to MongoDB failed!")
   } catch (error) {
     console.error(errorDB(error));
     process.exit(1);
   }
 }