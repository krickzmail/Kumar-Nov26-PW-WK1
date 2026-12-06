function palindrome(str){
    console.log("OriginalString without process:", str)
    const cleanStr = str.toLowerCase().replace(/\s/g, "");
    
    let reversedStr = cleanStr.split("").reverse().join("")
    console.log("OriginalString with process:", cleanStr);
    console.log("ReversedString:", reversedStr)
    return cleanStr === reversedStr
    /* if (str===reversedStr) {
        console.log("Given string is a palindrome")
    } else {
        console.log("Given string is not a palindrome")
    } */
}
console.log("'madam' is a palindrome:", palindrome("madam"))
console.log("'MaDam' is a palindrome:", palindrome("MaDam"))
console.log("'testleaf' is a palindrome:", palindrome("testleaf"))
console.log("'nurses run' is a palindrome:", palindrome("nurses run"))

/* palindrome("madam")
palindrome("MaDam")
palindrome("testleaf")
palindrome("nurses run") */
