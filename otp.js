function validOtp(otp) {

    
    if (typeof otp !== "string" || otp.length < 8) {
        return false;
    }

    
    if (!otp.startsWith ("ph")) {
        return false;
    }

    return true;
}


