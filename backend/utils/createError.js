

 export const createError = (message, status) => {
    const error = new Error(message);
    error.statusCode = status || 500;
    throw error;
 }  