 import {motion} from 'framer-motion'
 import {type FormEvent } from 'react'
import { useAuthStore } from '../store/authStore';
import Input from '../components/Input';
import { ArrowLeft, Loader, Mail } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router';
 const ForgotPasswordPage = () => {

    const {isLoading, forgotPassword, isSubmitted, email, setEmail, error} = useAuthStore();

    const handleSubmit = async(e : FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      await forgotPassword(email);
   
    }

   return (
     <motion.div
      initial={{ opacity:0, y:20 }}
      animate={{opacity:1, y:0, transition:{duration:0.5}}}
      className='max-w-md w-full shadow-xl backdrop-filter backdrop-blur-xl bg-gray-800 bg-opacity-50 rounded-2xl overflow-hidden'
     >
      <div className="p-8">
         <h1 className='font-bold text-3xl mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500'>
          Forgot Password
        </h1>
        {!isSubmitted ? (
            <form onSubmit={handleSubmit}>
                <p className="text-gray-300 mb-6 text-center">
                    Enter your email address and we'll send you a link to reset your password.
                </p>

                <Input icon={Mail} placeholder='Email Address' type='email' value={email} required onChange={(e) => setEmail(e.target.value)}/>
                <Button> {isLoading ? <Loader className='size-5 animate-spin text-center mx-auto'/> : "Send Reset Link"} </Button>
                 {error && <p className='text-red-500 mt-2.5'>{error}</p>}
            </form>
        ) : (<>
       <div className="flex flex-col w-full text-center justify-center items-center">
         <motion.div initial={{scale:0}} animate={{scale:1, transition:{type:"spring", stiffness:500, damping:50}}}
          className="bg-gradient-to-t from-green-500 from-10% to-emerald-500 p-4  rounded-full w-fit mb-6">
            <Mail className='text-gray-950/60' size={25}/></motion.div>
            
         <p className='text-gray-300'>If an account exists for <span className='font-semibold text-green-400'>{email}</span>, you'll receive a password reset link shortly </p>
       </div>
        </>)}
      </div>
      <div className="px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center">
          <Link className='text-green-400 flex items-center justify-center gap-2 hover:text-green-500' to="/login">
           <ArrowLeft size={16}/> Back to login
          </Link>
      </div>
     </motion.div>
   )
 }
 
 export default ForgotPasswordPage
 