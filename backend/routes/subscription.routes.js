import express from "express";
import path from 'path'
import url from 'url'
import { subscription, unsubscription } from "../controllers/subscription.controller.js";
import { emailTokenProtect } from "../middlewares/auth.middlewares.js";

 
 const __filename = url.fileURLToPath(import.meta.url);
 const __dirname = path.dirname(__filename)
 
 const router = express.Router();
  
 router.get("/subscribe", emailTokenProtect, subscription)
 router.get("/unsubscribe", emailTokenProtect, unsubscription)
 router.get("/success-subscription", (req, res) => {
    res.sendFile(path.join(__dirname, '../public/subscribe.html'))
 })

  router.get("/success-unsubscription", (req, res) => {
    res.sendFile(path.join(__dirname, '../public/unsubscribe.html'))
 })
  
 
 
  export default router;
 