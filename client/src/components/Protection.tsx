import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuthStore } from "../store/authStore";

interface Children {
  children: ReactNode
}
  export const RedirectAuthenticatedUser = ({children}:Children) => {
    const {isAuthenticated, user} = useAuthStore()
    if(isAuthenticated && user?.isVerified) return <Navigate to="/" replace/>
   return <>{children}</>;
   }

   export const ProtectRoute = ({children}:Children) => {
    const {isAuthenticated, user} = useAuthStore();
    if(!isAuthenticated) return <Navigate to="/login" replace/>
    if(!user?.isVerified) return <Navigate to="/verify-email" replace/>
    return <>{children}</>;

   }