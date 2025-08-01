import { useState, useRef, useEffect, type FormEvent } from "react"
import {motion} from 'framer-motion'
import Button from "../components/Button";
import { Dot } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

 
 const EmailVerificationPage = () => {
    const {verifyEmail, error, isLoading, checkAuth} = useAuthStore();
    useEffect(() => checkAuth() ,[checkAuth]);
    const [code, setCode] = useState(["", "", "", "", "", ""])
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const formRef = useRef<HTMLFormElement | null>(null)
    const navigate = useNavigate();

    const moveCursorToStart = (i:number) => {
        requestAnimationFrame(() => {
          if(inputRefs.current) {
          const inputRef = inputRefs.current[i];
          if(inputRef) {
            inputRef.focus();
            inputRef.setSelectionRange(1,1);
          }
        }
        })
    }

    const handleChange = (i:number, value:string) => {
        const newCode = [...code];

        // handle pasted content : this works only if you paste the entire code or at least more than in one go.
        if(value.length > 1) {
            const pastedCode = value.slice(0,6).split(""); // 123456
            for(let i = 0; i < 6; i++){
                newCode[i] = pastedCode[i] || ""; // newcode[0] = pastedCode[0] /
                // the first empty place = the first character from the code,
                // and also if the pastedCode[i] exists assign it otherwise fallback to an emty string
            }
            setCode(newCode);
            // focus on the last non-empty input or the first empty one

            const lastFilledIndex = newCode.findLastIndex((digit) => digit !== "");
            const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5;
            inputRefs.current[focusIndex]?.focus();
        } else {
            newCode[i] = value;
            setCode(newCode)

            if(value && i < 5) {
              inputRefs.current[i + 1]?.focus()
            }
        }
    }
    const handleKeyDown = (i:number, e:React.KeyboardEvent<HTMLInputElement>) => {
       switch(e.key) {
        case "Backspace" : 
        if(!code[i] && i > 0){
          inputRefs.current[i - 1]?.focus();
        }
        break;

        case "ArrowRight" : 
        if(i < code.length - 1){
        inputRefs.current[i + 1]?.focus();       
        }else {
          inputRefs.current[0]?.focus();
        }
        break;

        case "ArrowLeft" : 
        if(i > 0) {
          inputRefs.current[i - 1]?.focus();
           moveCursorToStart(i - 1);
        } else {
          inputRefs.current[code.length - 1]?.focus();
           moveCursorToStart(code.length - 1);
        }
        break;

        default: break;
       }
    }

    const handleSubmit = async(e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
         try {
        const verificationCode = code.join("");
        await verifyEmail(verificationCode);
        navigate("/");
        toast.success(`Email verified successfully!`)
        } catch (error) {
          console.error(error);
        }
    }

    useEffect(() => {
        if(code.every(digit => digit !== '')) {
          formRef.current?.requestSubmit();
        }
    }, [code])
   return (
       <motion.div
     initial={{opacity:0, y:20}}
     animate={{opacity:1, y:0}}
     transition={{duration:0.5}}
     className='relative max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
     >
      <div className='p-8'>
        <h1 className='font-bold text-3xl mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500'>
          Verify Email
        </h1>
        <p className="text-center text-gray-300 mb-6">Enter the 6-digit code sent to your email address</p>

        <form onSubmit={handleSubmit} ref={formRef} className="space-y-6">
            <div className="flex justify-between">
              {code.map((digit, index) => (
                <input type="text"
                onFocus={() => moveCursorToStart(index)}
                 key={index}
                 ref={(el) => { inputRefs.current[index] = el } }
                 maxLength={6}
                 value={digit}
                 onChange={(e) => handleChange(index, e.target.value)}
                 onKeyDown={(e) => handleKeyDown(index, e)} 
                 className="w-12 h-12 text-center text-2xl font-bold bg-gray-700 text-white border-2
                 border-gray-100/5 rounded-lg focus:border-green-500 focus:outline-none
                 "
                 />
              ))}
            </div>
              {error && <p className="text-red-500 font-semibold mt-2">{error}</p>}
        <Button>{isLoading ? <div className="flex items-center justify-center gap-1">
          <span>Verifying</span>{[0,1,2].map((_,i) => (
            <span key={i} className="w-2 animate-bounce duration-200 relative top-1" style={{animationDelay: `${200*i}ms`}}><Dot/></span>
          ))}
        </div>
        : "Verify Email"}</Button>
        </form>

     

        </div>
      </motion.div>
   )
 }
 
 export default EmailVerificationPage
 