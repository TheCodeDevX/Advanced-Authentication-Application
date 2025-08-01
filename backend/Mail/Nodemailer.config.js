import nodemailer from 'nodemailer';
import 'dotenv/config'
import { PASSWORD_RESET_REQUEST_TEMPALTE, PASSWORD_RESET_SUCCESS_TEMPLATE, VERIFICATION_EMAIL_TEMPLATE, WELCOME_EMAIL_TEMPLATE } from './templates/email.templates.js';
const CLIENT_URL = process.env.CLIENT_URL;

 const transporter = nodemailer.createTransport({
  service:"gmail",
  auth : {
    user : "hajarrian2227@gmail.com",
    pass: process.env.EMAIL_PASSWORD
  }
 })

  export const sendVerificationEmail = async(recipient, verificationToken) => {
    try {
    const info = await transporter.sendMail({
      from : "hajarrian2227@gmail.com",
      to : recipient,
      subject : "Verify Your Email",
      html : VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken)
    });

    console.log(`Email Sent! ${info.response}`)
     
    } catch (error) {
      console.error(`[VERIFICATION EMAIL ERROR]: ${error}`)
    }
  }

  export const sendWelomeEmail = async(recipient, userName, token) => {
    try {
      const info = await transporter.sendMail({
      from : "hajarrian2227@gmail.com",
      to : recipient,
      subject : "Welcome Email!",
      html : WELCOME_EMAIL_TEMPLATE(userName, token)
      }) 
      console.log(`Email sent! ${info.response}`)
    } catch (error) {
       console.error(`[WELCOME EMAIL ERROR]: ${error}`)
    }

  }

  export const sendResetPasswordRequest = async(recipient, token) => {
    try {
      const info = await transporter.sendMail({
        from : "hajarrian2227@gmail.com",
        to: recipient,
        subject: "Password Reset",
        html : PASSWORD_RESET_REQUEST_TEMPALTE.replace("{resetURL}", `${CLIENT_URL}/reset-password/${token}`)
        
      })

      console.log(`Email sent! ${info.response}`)
    } catch (error) {
      console.log(`[PASSWORD RESET ERROR] : ${error}`)
    }
  }

  export const sendResetSuccessEmail = async(recipient, userName) => {
    try {
      const info = await transporter.sendMail({
        from : "hajarrian2227@gmail.com",
        to: recipient,
        subject: "Password Reset Successful",
        html : PASSWORD_RESET_SUCCESS_TEMPLATE(userName)
        
      })

      console.log(`Email sent! ${info.response}`)
    } catch (error) {
      console.log(`[PASSWORD RESET ERROR] : ${error}`)
    }
  }