import jwt from "jsonwebtoken";
import { createError } from "../utils/createError.js";
import User from "../models/user.models.js";
import 'dotenv/config'

 export const protect = async(req, res, next) => {
    try {
        const token = req.cookies.jwt;
        if(!token) createError("Unauthorized, no token provided", 401)

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(!decoded) createError("Unauthorized, invalid token", 401)
            
        const user = await User.findById(decoded.userId).select("-password");
        if(!user) createError("user not found", 404)
        req.user = user;
        next();
    } catch (error) {
        console.error(`[PROTECT ERROR]: ${error}`)
        next(error)
    }
 }

 
 export const emailTokenProtect = async(req, res, next) => {
   try {
     const token = req.query.token;
     console.log("token",token)
    if(!token)  createError("Unauthorized, no token provided",401)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded) createError("Unauthorized user, invalid token.",401)
        const user = await User.findById(decoded.userId).select("-password");
    if(!user) createError("user not found", 404)
        req.user = user;
    next()
   } catch (error) {
    console.error(`[TOKEN EMAIL PROTECTION ERROR]: ${error}`)
    next(error)
   }
 }