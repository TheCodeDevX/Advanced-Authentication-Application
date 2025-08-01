import FloatingShape from "./components/FloatingShapes"
import {Routes, Route} from 'react-router'
import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import EmailVerificationPage from "./pages/EmailVerificationPage"
import {Toaster} from "react-hot-toast"
import { useAuthStore } from "./store/authStore"
import { useEffect} from "react"
import { ProtectRoute, RedirectAuthenticatedUser } from "./components/Protection"
import LoadingSpinner from "./components/Spinner"
import DashboardPage from "./pages/DashboardPage"
import ForgotPasswordPage from "./pages/ForgotPasswordPage"
import ResetPasswordPage from "./pages/ResetPasswordPage"

const App = () => {
  const {isCheckingAuth, isAuthenticated, isLoading, checkAuth, user} = useAuthStore();
  useEffect(() => {checkAuth()}, [checkAuth])
  console.log("isAuthenicated: ",isAuthenticated, "user: ", user);
  if(isCheckingAuth || isLoading) return <LoadingSpinner/>

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900
     to-emerald-900 flex items-center justify-center relative overflow-hidden">

      <FloatingShape color="bg-green-500" size="w-64 h-64" top="-5%" left="10%" delay={0} />
       <FloatingShape color="bg-green-500" size="w-48 h-48" top="70%" left="80%" delay={5} />
        <FloatingShape color="bg-green-500" size="w-32 h-32" top="80%" left="-10%" delay={2} />

        <Routes>
          <Route path="/" element={<ProtectRoute><DashboardPage/></ProtectRoute>}/>
          <Route path="/signup" element={<RedirectAuthenticatedUser><SignupPage/></RedirectAuthenticatedUser> }/>
           <Route path="/login" element={<RedirectAuthenticatedUser><LoginPage/></RedirectAuthenticatedUser>}/>
           <Route path="/verify-email" element={<RedirectAuthenticatedUser><EmailVerificationPage/></RedirectAuthenticatedUser>}/>
           <Route path="/forgot-password" element={<RedirectAuthenticatedUser><ForgotPasswordPage/></RedirectAuthenticatedUser>}/>
           <Route path="/reset-password/:token" element={<RedirectAuthenticatedUser><ResetPasswordPage/></RedirectAuthenticatedUser>}/>
        </Routes>
        <Toaster/>
    </div>
  )
}

export default App
