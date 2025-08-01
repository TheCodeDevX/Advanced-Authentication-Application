import User from "../models/user.models.js";
import { genToken } from "../utils/generateToken.js";
import { sendResetPasswordRequest, sendResetSuccessEmail, sendVerificationEmail, sendWelomeEmail } from "../Mail/Nodemailer.config.js";
import { createError } from "../utils/createError.js";
import { controllerWrapper } from "../utils/controllerWrapper.js";
import crypto from 'crypto'
import { CapitalizedName } from "../utils/CapitializedName.js";
import bcrypt from 'bcryptjs'

// @desc   Register a new user 
// @route  POST /api/auth/signup
// @access Public

export const signup = controllerWrapper(async(req, res, next) => {
 try {
     const {name, email, password} = req.body;
      if(!name && !email && !password) {
      createError("All fields are required!", 400)
   } else if(!name)    { createError('name is required!',400) }
     else if(!email)   { createError('email is required!',400) }
     else if(!password){ createError("password is required",400) }

   const existingEmail = await User.findOne({email});
   if(existingEmail)  createError('User already exists', 400)

   const newUser = await User.create({
      name,
      email,
      password,
   })

   if(!newUser)  createError('Invalid user data', 400)
   
   genToken(res, newUser._id);
   await sendVerificationEmail(newUser.email, newUser.verificationToken)

   res.status(201).json({
   success:true,
   message : "user created successfully",
   user: {...newUser._doc, password : undefined}})


 } catch (error) {
   console.error(`[SIGNUP ERROR] : ${error.message}`)
   next(error)
 }

})

// @desc   Verify user's email
// @route  POST /api/auth/verify-email
// @access Public

export const verifyEmail = controllerWrapper(async(req, res, next) => {
   
   try {
      const {code} = req.body;
      const user = await User.findOne({
         verificationToken : code,
         verificationTokenExpiresAt : { $gt : Date.now() } // whcih means it's still valid
      })
      if(!user)  createError("Invalid or expired verification token", 401)
           const token = genToken(res, user._id)
      await sendWelomeEmail(user.email, CapitalizedName(user.name), token);
      await User.updateOne({_id:user._id}, {
         $set : {
            isVerified : true,
            verificationToken:null,
            verificationTokenExpiresAt:null,
         }
      });
      res.status(200).json({
         message : `${CapitalizedName(user.name)}, your email is verified!`,
         success : true,
         user : {...user._doc, password: undefined }
      })
   } catch (error) {
      console.error("[VERIFY EMAIL ERROR]", error)
      next(error)
   }
})


// @desc   log in a user 
// @route  POST /api/auth/signup
// @access Public

export const login = controllerWrapper(async(req, res, next) => {
  try {
   const {email, password} = req.body;
   const user = await User.findOne({email})
   if(!user)  createError("Invalid email address", 400);
   const isPasswordValid = await user.matchPassword(password);
   if(!isPasswordValid)   createError("Invalid Password", 400);
   genToken(res, user._id);
   await User.updateOne({_id:user._id}, {$set: {lastLogin : new Date() }})
   return res.status(200).json({message:"logged in successfully", success:true, user:{...user._doc, password:undefined}});

  } catch (error) {
    console.error(`[LOGIN ERROR] : ${error}`)
    next(error)
  }
})

// @desc   log out a user 
// @route  POST /api/auth/logout
// @access Public

export const logout = controllerWrapper(async(req, res, next) => {
 try {
     res.clearCookie("jwt")
     res.status(200).json({success:true, message : "logged out successfully"})

 } catch (error) {
    console.error(`"[LOGOUT ERROR]:" ${error}`)
    next(error)
 }
})

// @desc   Handle forgot password logic
// @route  POST /api/auth/forgot-password
// @access Public

export const forgotPassword = controllerWrapper(async(req, res, next) => {
 try {
   const {email} = req.body;
   const user = await User.findOne({email});
   if(!user) createError("User email not found", 404);
   // generate random token 
   const resetPasswordToken = crypto.randomBytes(32).toString("hex")
   const resetPasswordExpiresAt = Date.now() + 1000 * 60 * 60 // 1 hour
 
   await User.updateOne({_id:user.id}, {$set: {resetPasswordToken, resetPasswordExpiresAt}});
   await sendResetPasswordRequest(user.email, resetPasswordToken);

   res.status(200).json({success:true, message :"password reset link sent to your email!"})
 } catch (error) {
    console.error(`[FORGOT PASSWORD ERROR]: ${error}`)
    next(error)
 }
})

// @desc   Handle forgot password 
// @route  PUT /api/auth/reset-password/:token
// @access Public

export const resetPassword = controllerWrapper(async(req, res, next) => {
 try {
    const {token} = req.params;
    const {password} = req.body;

    const user = await User.findOne({resetPasswordToken: token, resetPasswordExpiresAt: {$gt: Date.now()}})
    if(!user)  createError("Invalid or expired reset token");
    // update password
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.updateOne({_id:user._id}, {$set: {password:hashedPassword, resetPasswordExpiresAt: null, resetPasswordToken:null}})
    await sendResetSuccessEmail(user.email, CapitalizedName(user.name))
    res.status(200).json({success:true, message : "Your password has been reset successfully!"})

 } catch (error) {
    console.error('[RESET PASSWORD ERROR]: ', error);
    next(error)
 }
})


// @desc   Verify if the user is authenticated.
// @route  POST /api/auth/check
// @access Private

export const checkAuth= controllerWrapper(async(req, res, next) => {
 try {
   const user = req.user;
   if(!user)  createError("User not authenticated", 401);
   res.status(200).json({success:true, message:"user authenticated successfully!", user});
 } catch (error) {
    console.error('[CHECK AUTH ERROR]: ', error);
    next(error)
 }
})