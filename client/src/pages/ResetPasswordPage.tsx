import { useNavigate, useParams } from "react-router"
import {motion} from 'framer-motion'
import { useAuthStore } from "../store/authStore";
import { useState, type FormEvent } from "react";
import Input from "../components/Input";
import { Lock } from "lucide-react";
import Button from "../components/Button";
import toast from "react-hot-toast";

 
 const ResetPasswordPage = () => {
    const {token} = useParams();
    const navigate = useNavigate()
    const {error, message, isLoading, resetPassword} = useAuthStore();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("")
    const handleSubmit = async (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(password !== confirmPassword) {
            toast.error("passwords do not match")
            return;
        }
            try {
                  await resetPassword(password, token)
              toast.success("password reset successfully, redirecting to login page...")
              setTimeout(() => navigate("/login") , 3000)
            } catch (error:any) {
                toast.error(error?.message ||"Something went wrong , please try again!")
                console.error(error)
            }
            
    }
   return (
    <motion.div 
    initial={{opacity:0, y:20}}
    animate={{opacity:1, y:0, transition:{duration:0.5}}}
    className='max-w-md w-full shadow-xl backdrop-filter backdrop-blur-xl bg-gray-800 bg-opacity-50 rounded-2xl overflow-hidden'
    >
    <div className="p-8">
        <h1 className='font-bold text-3xl mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500'>
          Reset Password
        </h1>
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
         {message && <p className="text-green-500 mb-4 text-sm">{message}</p>}

         <form onSubmit={handleSubmit}>
            <Input
            icon={Lock}
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value) }
            required
            />

            <Input
            icon={Lock}
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value) }
            required
            />

            <Button>{isLoading ? "Reseting..." : "Set New Password"}</Button>
         </form>


    </div>
    </motion.div>
   )
 }
 
 export default ResetPasswordPage
 