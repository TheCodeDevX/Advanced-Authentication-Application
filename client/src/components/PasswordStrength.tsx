import { Check, X } from "lucide-react"
interface Password {
  password:string
}

 export const PasswordCriteria = ({password} : Password) => {

    const criteria = [

        { label:"At least 6 characters long", met : password.length >=6 },
        { label:"Contains uppercase letter", met : /[A-Z]/.test(password) },
        { label:"Conatins lowercase letter", met : /[a-z]/.test(password)},
        { label:"Contains a number", met : /\d/.test(password)},
        { label:"Contains a special character", met : /[^A-Za-z-0-9]/.test(password) }

    ]
   return (
     <div>
       <div className="mt-4 space-y-1">
        {criteria.map((item) => (
            <div key={item.label} className="flex items-center text-xs">
                {item.met ? (
                    <Check className="size-4 text-green-500 mr-2"/>
                ) : (
                  <X className="size-4 text-gray-500 mr-2"/>  
                )}
                <span className={`${item.met ? "text-green-500" : "text-gray-500"}`}>{item.label}</span>
            </div>
        ))}
       </div>
     </div>
   )
 }
 
 export const PasswordStrengthMeter = ({password}:Password) => {
   const getStrength = (pass:string) => {
   let strength = 0;
   if(pass.length >= 6) strength++; // plus 1
   if(/[A-Z]/.test(pass) && /[a-z]/.test(pass)) strength++;
   if(/\d/.test(pass)) strength++;
   if(/[^a-zA-Z\d]/.test(pass)) strength++;
   return strength;
   }
   const strength = getStrength(password);
    
   const getStrengthText = (strength:number) => {
    if(strength === 0) return 'Very weak';
    if(strength === 1) return "Weak";
    if(strength === 2) return "Fair";
    if(strength === 3) return "Good";
    return "Strong"
   }

    const getColor = (strength:number) => {
    if(strength === 0) return 'bg-red-500';
    if(strength === 1) return "bg-red-400";
    if(strength === 2) return "bg-yellow-400";
    if(strength === 3) return "bg-lime-400" ;
    return "bg-green-500"
   }

   
   const getTextColor = (strength:number) => {
    const map = ["text-red-500", "text-red-400","text-yellow-400", "text-lime-400", "text-green-500"];
    return map[strength] || "text-gray-500"
   }

   return (
    <div className="mt-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400 mb-2">
          Password Strength
        </span>

        <span className={`text-xs ${getTextColor(strength)}`}>{getStrengthText(strength)}</span>
      </div>

      <div className="flex space-x-1 ">
        {[...Array(4)].fill("").map((_,i) => (
          <div className={`h-1 w-1/4 rounded-full transition-colors duration-300
            ${ i < strength ? getColor(strength) : "bg-gray-700"  }
            `} key={i}></div>
        ))}

        {/*  indexes : 0, 1, 2, 3, 4  */} 
        {/* if the strength = 1, 0 < 1 . one colored bar  */}
        {/* if the strength = 2 , 0 < 2 and 1 < 2 . two colored bars */}
        {/* if the strength = 3 , 0<3 and 1<3 and 2<3 three colored bars */}
        {/* if the strength = 4, 0<4 and 1<4 and 2<4 and 3<4 4 colored bars. */}

      </div>
    </div>
   )

 }