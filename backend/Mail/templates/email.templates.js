export const VERIFICATION_EMAIL_TEMPLATE =   `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Your Email</title>
</head>
<body style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color:#333; max-width: 600px; margin: 0 auto;
padding: 20px;">
    <div style="text-align: center; padding: 20px; background: linear-gradient(to right, #4CAF50, #45a049);">
        <h1 style="color: #fff; margin: 0;">Verify Your Email</h1>
    </div>

    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <p>Hello,</p>
        <p>Thank you for signing up! Your verification code is</p>
        <div style="text-align: center; margin: 30px 0;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #4CAF50">{verificationCode}</span>
        </div>
    <p>Enter this code on the verification page to complete your registration.</p>
    <p>This code will expire in 15 minutes for security reasons.</p>
    <p>If you didn't create an account with us, please ignore this email.</p>
    <p>Best regards,<br>Your App Team</p>
    </div>
     <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>`

export const WELCOME_EMAIL_TEMPLATE = (userName, token) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome Email!</title>
</head>
<body style="padding: 0; margin: 0; background-color: #F7F7F7; font-family: Arial, Helvetica, sans-serif;">
    <table width="100%" style="padding: 30px;" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="center">
            <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px;
             background-color: #FFFFFF;
             padding-top: 60px; padding-bottom: 60px; padding-left: 30px; padding-right: 30px; border-radius: 10px;
             box-shadow: 0px 0px 10px 1px rgba(0, 0, 0, .1)">
                <tr>
                    <td>
                        <h1 style=" font-size: 24px; color: #111111d7; text-align: left;">Welcome to HighAuth,
                             <span style="color: #45a049;">${userName || 'User'}</span>!</h1>
                        <h2 style="font-size: 18px; color: #444; font-weight: 300;">Hi 
                            <span style="color: #45a049;">${userName || 'User'}</span>,</h2>
                    </td>
                </tr>

                <tr>
                    <td style=" color: #444; font-size: 14px; ">
                          <p style="padding-bottom: 10px;">Thank you for joining
                             <span style="font-weight: bold;">HighAuth!</span> We're excited to have you.</p>
                          <p style="padding-bottom: 20px;">Get started now by completing your profile or exploring the features!</p>
                          
                        <span style="font-size: 12px; color: #555;">To get started, take this next step:</span>
                    </td>
                </tr>
              

                <tr align="center">
                    <td style="padding-top: 30px; padding-bottom: 30px; font-size: 14px;">
                         <a href="http://localhost:8000/subscribe?token=${token}" target="_blank"
                         style="text-decoration: none;  text-align: center ;
                          padding: 15px 30px; outline: none; border: none; border-radius: 10px;
                        font-weight: bold; background-color: #000; color: #ffffff; cursor: pointer;" >Next Step</a>
                    </td>
                </tr>
                 
                <tr>
                    <td  style="font-size: 14px; color: #444;">
                       <p style="font-size: 12px !important; padding-bottom: 20px;">Need help? Visit our support center or reply to this email</p>
 
                        
                         <p>Cheers,</p>
                          <p style="font-weight: bold;">The <span>HighAuth</span> Team.</p>
                        <hr style="margin: 20px; opacity: 0.5;">
            
        </td>
                </tr>


             <tr align="center">
                        <td style="font-size: 13px; color: #555; font-style: italic;">
                        <span>If you'd rather not receive emails from us, you can</span>
                         <a href="http://localhost:8000/unsubscribe?token=${token}" target="_blank"
                          style="background: transparent; outline: none; border: none; color: #0077ff; 
                         text-decoration: underline; cursor: pointer;">Unsubscribe here</a>
                         </td>
             </tr>

             </table>
       </td>
      </tr>  
    </table>
</body>
</html>`;


 export const PASSWORD_RESET_REQUEST_TEMPALTE=   `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your Password</title>
</head>
<body style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color:#333; max-width: 600px; margin: 0 auto;
padding: 20px;">
    <div style="text-align: center; padding: 20px; background: linear-gradient(to right, #4CAF50, #45a049);">
        <h1 style="color: #fff; margin: 0;">Password Reset</h1>
    </div>

    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <p>Hello,</p>
        <p>We received a request to reset your password. If you didn't make this request, please ignore this email.</p>
        <p>To reset your password, click the button below:</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="{resetURL}" style="background-color: #4CAF50; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
    </div>
    <p>This link will expire in 1 hour for security reasons.</p>
    <p>Best regards,<br>Your App Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>`;


export const PASSWORD_RESET_SUCCESS_TEMPLATE = (userName) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset Successful</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4CAF50, #45a049); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">Password Reset Successful</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello ${userName} ,</p>
    <p>We're writing to confirm that your password has been successfully reset.</p>
    <div style="text-align: center; margin: 30px 0;">
      <div style="background-color: #4CAF50; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
        ✓
      </div>
    </div>
    <p>If you did not initiate this password reset, please contact our support team immediately.</p>
    <p>For security reasons, we recommend that you:</p>
    <ul>
      <li>Use a strong, unique password</li>
      <li>Enable two-factor authentication if available</li>
      <li>Avoid using the same password across multiple sites</li>
    </ul>
    <p>Thank you for helping us keep your account secure.</p>
    <p>Best regards,<br>Your App Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;


