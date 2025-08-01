import User from "../models/user.models.js"
import { controllerWrapper } from "../utils/controllerWrapper.js"
import { createError } from "../utils/createError.js";
 // @desc Subscribe a user 
// @route GET /api/auth/subscribe
// @access Private

 export const subscription = controllerWrapper(async(req, res, next) => {
   try {
    console.log(req.user)
    const user = req.user
    if(!user) createError("user not found", 404) 
    // const alreadySubscribed = user.isSubscribed === "subscribed";
    // if(alreadySubscribed) return createError("User is already subscribed", 400);
     await User.findByIdAndUpdate(user._id, {isSubscribed : "subscribed"}, {new : true});
     res.redirect("/success-subscription")
   } catch (error) {
    console.error(`[SUBSCRIPTION ERROR]`)
    next(error)
   }
 })

  // @desc Unsubscribe a user 
// @route GET /api/auth/unsubscribe
// @access Private

 export const unsubscription = controllerWrapper(async(req, res, next) => {
   try {
    const user = req.user;
    if(!user) createError("user not found", 404);
     await User.findByIdAndUpdate(user._id, {isSubscribed :"unsubscribed"}, {new : true})
     res.redirect("/success-unsubscription")
   } catch (error) {
    console.error(`[UNSUBSCRIPTION ERROR]: ${error}`)
    next(error)
   }
 })

 
