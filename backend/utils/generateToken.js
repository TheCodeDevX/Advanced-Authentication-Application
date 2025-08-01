import jwt from 'jsonwebtoken'
import 'dotenv/config'

 export const genToken = (res, userId) => {
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn:"7d"})
    res.cookie("jwt", token, {
      httpOnly: true,
      secure : process.env.NODE_ENV !== "development",
      sameSite: "lax",
      maxAge : 1000 * 60 * 60 * 24 * 7
    })
    return token;
 }