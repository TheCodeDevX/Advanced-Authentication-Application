import bcrypt from "bcryptjs";
import mongoose from "mongoose";


 const userSchema = new mongoose.Schema({
    name :{
        type : String,
        required : [true, "name is required"],
        trim:true
    },

    email :{
        type : String,
        unique:true,
        required : [true, "email is required"],
        trim:true,
        lowercase : true
    },

    password :{
        type : String,
        required : [true, "name is required"],
        trim:true,
        minlength:[5, "password must be at least 5 characters long"],
    },

    lastLogin : {
        type : Date,
        default : Date.now
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    resetPasswordToken : String,
    resetPasswordExpiresAt: Date,
    verificationToken: {
    type : String
    },
    verificationTokenExpiresAt:{
    type : Date
    },
    isSubscribed : {
    type : String,
    default: "pending",
    enum : ["subscribed", "unsubscribed", "pending"] 
    }
    
}, {timestamps:true})

 userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
 });

 userSchema.pre("save", function(next){
  if(!this.verificationToken){
  this.verificationToken = Math.floor(100000 + Math.random() * 900000);
  }
  next()
 })

 userSchema.pre("save", function(next){
    if(!this.verificationTokenExpiresAt){
        this.verificationTokenExpiresAt = Date.now() + 1000 * 60 * 60 * 24 // after 24 hours from now
    }
    next()
 })

 userSchema.methods.matchPassword = async function(enteredPassword){
    return await bcrypt.compare(enteredPassword, this.password)
 }

 const User = mongoose.model("User", userSchema);
 export default User;