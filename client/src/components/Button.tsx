import {motion, type HTMLMotionProps} from 'framer-motion'
import { type ButtonHTMLAttributes, type ReactNode } from 'react'

 type BtnProps =  HTMLMotionProps<"button"> & ButtonHTMLAttributes<HTMLButtonElement> 

 interface MotionButtonProps extends BtnProps  {
  children : ReactNode
 }

  
  const Button = ({children, ...props} : MotionButtonProps) => {
    return (
       <motion.button whileTap={{scale:.98}} whileHover={{scale:1.02}} type='submit' {...props}
        className='mt-5 w-full py-2 px-4 bg-gradient-to-r from-green-500  to-emerald-500 text-gray-800
        font-medium rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2
      focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'>
       {children}
      </motion.button>
    )
  }
  
  export default Button
  