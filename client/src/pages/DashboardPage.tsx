 import {motion} from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { formatDate } from '../utils/formatDate';
import { Loader } from 'lucide-react';
 const DashboardPage = () => {
  const {user, isLoading, logout}= useAuthStore();
  const handleLogout = () => logout();
   return (
     <motion.div
     initial={{opacity:0, scale:0.9}}
     exit={{opacity:0, scale:0.9}}
     animate={{opacity:1, scale:1, transition:{duration:.5}}}
     className='max-w-md w-full mx-auto mt-10 p-8 bg-gray-900 bg-opacity-80 backdrop-filter backdrop-blur-lg rounded-xl
     shadow-2xl border border-gray-800'
     >
       <h2 className='font-bold text-3xl mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-600 text-transparent bg-clip-text'>
        Dashboard
       </h2>

       <div className="space-y-6">
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0, transition:{delay:0.2}}}
         className="p-4 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700">
          <h3 className='text-xl font-semibold text-green-400 mb-3'>
            Profile Information
          </h3>
          <p className='text-gray-300'>Name : <span className='text-emerald-300'>{user?.name}</span></p>
          <p className='text-gray-300'>Email: <span className='text-emerald-300'>{user?.email}</span></p>
        </motion.div>

         <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0, transition:{delay:0.2}}}
         className="p-4 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700">
           <h3 className='text-xl font-semibold text-green-400 mb-3'>
            Account Activity
          </h3>

          <p className="text-gray-300 font-semibold">Joined <span className="font-normal ml-2 text-emerald-300">
            {formatDate(user?.lastLogin ?? "", {relative: false})}</span></p>

          <p className='text-gray-300 font-semibold'>
            Last Login:
            <span className="font-normal ml-2 text-emerald-300">{formatDate(user?.lastLogin ?? "", {relative : true})}</span>
          </p>
         </motion.div>

         <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0, transition:{delay:.8}}} className='mt-4'>
          <motion.button
          onClick={handleLogout}
          whileHover={{scale:1.05}}
          whileTap={{scale:1}}
          className='w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-gray-900 font-semibold
          rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500
          focus:ring-offset-2 focus:ring-offset-gray-900'
          >
          {isLoading ? <Loader className="size-5 animate-spin"/> : " Logout"}
          </motion.button>

         </motion.div>

       </div>
     </motion.div>
   )
 }
 
 export default DashboardPage
 