import {motion} from 'framer-motion'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import Input from '../components/Input';
import {User, Mail, Lock, Loader} from 'lucide-react'
import { Link } from 'react-router';
import { PasswordCriteria, PasswordStrengthMeter} from '../components/PasswordStrength';
import Button from '../components/Button';
import {useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router';

 const SignupPage = () => {
  const {signup, error, isLoading} = useAuthStore();
  const navigate = useNavigate()
  const [formState, setFormState] = useState({
    name:"",
    email:"",
    password:"",
  })
  const handleSubmit = async(e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await signup(formState);
      navigate("/verify-email")
      
    } catch (error) {
      console.log(error);
    }

  }

  const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setFormState(prev => ({...prev, [name]: value}));
  }
   return (
     <motion.div
     initial={{opacity:0, y:20}}
     animate={{opacity:1, y:0}}
     transition={{duration:0.5}}
     className='relative max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
     >
      <div className='p-8'>
        <h1 className='font-bold text-3xl mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500'>
          Create Account
        </h1>

        <form onSubmit={handleSubmit}>
          <Input icon={User} type="text" placeholder="Full Name" name="name" value={formState.name} onChange={handleChange}/>
          <Input icon={Mail} type="email" placeholder="Email Address" name="email" value={formState.email} onChange={handleChange}/>
          <Input icon={Lock} type="password" placeholder="Password" name="password" value={formState.password} onChange={handleChange}/>
          {error && <p className='text-red-500 font-semibold mt-2'>{error}</p>}

           <Button>{isLoading ? <Loader className='size-5 animate-spin text-center mx-auto'/> : "Sign up"}</Button>
          {/* password strength meter */}
          <PasswordCriteria password={formState.password}/>
          <PasswordStrengthMeter password={formState.password}/>
        </form>
      </div>
      <div className="px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center">
        <p className='text-sm text-gray-400'>
          Already have an account?{" "}
          <Link className='text-green-400' to="/login">
          Log in
          </Link>
        </p>
      </div>
     </motion.div>
   )
 }
 
 export default SignupPage
 