import {create} from 'zustand'
import axios from 'axios';

interface UserData {
 name : string,
 email: string,
 password: string
 isVerified : boolean
 lastLogin : string
}

 interface AuthDataTypes {
   user : UserData | null
   isAuthenticated : boolean
   error : any
   isLoading : boolean
   isCheckingAuth : boolean
   message : null | string
   isSubmitted :  boolean
   email : string,
   setEmail : (email:string) => void 
   signup : (data: Omit<UserData, "isVerified" | 'lastLogin'>) => void
   verifyEmail : (code: string) => void;
   checkAuth : () => void;
   login : (data:Omit<UserData, 'isVerified' | 'name' | 'lastLogin'>) => void;
   logout : () => void;
   forgotPassword : (email: string) => void;
   resetPassword : (password:string , token:string|undefined) => void;
 } 
 axios.defaults.withCredentials = true;

 export const useAuthStore = create<AuthDataTypes>((set) => ({
   user : null,
   isAuthenticated : false,
   error:null,
   isLoading : false,
   isCheckingAuth : true,
   message: null,
   isSubmitted:false,
   email:"",
   setEmail: (email) => set({email}),
   signup: async(data) => {
    set({isLoading : true, error:null });
    try {
       const res = await axios.post("/api/auth/signup", data);
        set({user:res.data?.user, isAuthenticated:true, isLoading:false})
    } catch (error:any) {
     let errMessage = "Error signing in";
    if(axios.isAxiosError(error)) {
      errMessage = error.response?.data?.message || errMessage;
    } else if(error instanceof Error){
      errMessage = error.message || errMessage;
    }
    set({error: errMessage, isLoading:false})
    throw error;
    }
   },
   login : async(data) => {
    set({isLoading: true, error: null})
    try {
      const res = await axios.post('/api/auth/login', data);
      set({user:res.data?.user, isLoading:false, isAuthenticated:true});
    } catch (error) {
      let errMessage = "Error logging in";
      if(axios.isAxiosError(error)) {
      errMessage = error.response?.data?.message || errMessage;
    } else if(error instanceof Error){
      errMessage = error.message || errMessage;
    }
    set({error: errMessage, isLoading:false})
    throw error;
      
    }
   },
   verifyEmail : async(code) => {
   set({isLoading:true, error:null});
   try {
    const res = await axios.post("/api/auth/verify-email", {code});
    set({user:res.data?.user, isLoading:false, isAuthenticated:true})
    return res.data;
   } catch (error) {
     let errMessage = "Error verification email";
     if(axios.isAxiosError(error)) {
      errMessage = error.response?.data?.message || errMessage;
    } else if (error instanceof Error) {
      errMessage = error.message || errMessage;
   }
   set({error:errMessage, isLoading:false})
   console.error("verification email error");
   throw error;
   }
 },

  checkAuth : async() => {
    set({isCheckingAuth:true, error:null})
   try {
   const res = await axios.get("/api/auth/check");
   set({user : res.data?.user, isAuthenticated:true, isCheckingAuth:false})
   } catch (error) {
    set({isCheckingAuth:false, error:null})
   }
  },

  logout : async () => {
    set({isLoading:true, error:null})
    try {
      await axios.post("/api/auth/logout");
      set({user:null, isAuthenticated:false, isLoading:false, error:null})
    } catch (error) {
      set({error: "Error logging out", isLoading:false});
      throw error;
    }
  },

  forgotPassword : async (email) => {
    set({isLoading:true, error:null, isSubmitted:false})
    try {
      const res = await axios.post("/api/auth/forgot-password", {email});
      set({message:res.data?.message, isLoading:false, isSubmitted:true})
    } catch (error:any) {
      set({error:error.response?.data?.message || 'Error sending reset password email', isLoading:false})
      throw error;
    }
  },
  resetPassword: async (password, token) => {
    set({isLoading:true, error:null})
    try {
      const res = await axios.put(`/api/auth/reset-password/${token}`, {password});
      set({message:res.data?.message, isLoading:false, error:null})
    } catch (error:any) {
      set({isLoading:false, error:error.response?.data?.message})
      throw error;
    }
  }

 }))
  
 