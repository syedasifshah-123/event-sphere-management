const generateOtp = () => {

     const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

     return otpCode;
}

export default generateOtp;