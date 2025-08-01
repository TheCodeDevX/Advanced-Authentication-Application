

export const genVerificationCode = () => Math.floor(100000 + Math.random() * 900000).toString()
// this will create a number between 100000 to 999999 : a 6-digit verification code