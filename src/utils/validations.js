export function validateSignupData(data){
    if(!data || !data.firstName || !data.email){
        throw new Error("invalid data");
    }
}

export function validateSigninData(data){
    console.log('data',data);
    if(!data || !data.email || !data.password){
        throw new Error("body - Invalid credentials")
    }
}

export function validatePassword(word) {
    if (
        !word ||
        typeof word !== 'string' ||
        word.length < 8 ||
        !/[a-zA-Z]/.test(word)  ||       // At least one lowercase or uppercase
        !/[0-9]/.test(word) ||       // At least one number
        !/[^a-zA-Z0-9]/.test(word)   // At least one special character
    ) {
        throw new Error(
            "Password must contain at least 8 characters, one lowercase letter, one uppercase letter OR one number, and one special character"
        );
    }

    return true;
}