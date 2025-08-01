import {motion} from 'framer-motion'
 
 const LoadingSpinner = () => {
   return (
     <div className='min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex items-center justify-center
     relative overflow-hidden'>
       <motion.div className="size-16 border-4 border-t-4 rounded-full border-t-transparent"
       animate={{rotate:360}}
       transition={{duration:0.9, repeat:Infinity, ease:"linear"}}>

       </motion.div>
     </div>
   )
 }
 
 export default LoadingSpinner
 