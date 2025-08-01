import {formatDistanceToNow} from 'date-fns'

 export const formatDate = (dateString:string, { relative = true} : {relative : boolean} ) => {
 const date = new Date(dateString);
 if(isNaN(date.getTime())) return "Invalid date"
 if(relative) return formatDistanceToNow(date, {addSuffix:true})
   return date.toLocaleString("en-US", {
   year: "numeric",
   month: "short",
   day:"numeric"
   })

 }
 // const diff = (Date.now() - date.getTime()); 
// const seconds = Math.floor(diff / 1000);
// const minutes = Math.floor(diff / (1000 * 60))
// const hours = Math.floor(diff / (1000 * 60 * 60))

// if(seconds < 60) {
//    return `about ${seconds} seconds ago`;
// } else if (minutes < 60) {
//    return `about ${minutes} minutes ago`
// } else {
//    return `about ${hours} hours ago`
// }
//  return date.toLocaleString("en-Us", {
//   year: "numeric",   // → 2025
//   month: "short",    // → Jul
//   day: "numeric",    // → 28
//   hour: "2-digit",   // → 03
//   minute: "2-digit", // → 45
//   hour12: true       // → adds AM/PM
//  })
