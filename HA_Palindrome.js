function isPalindrome(str){
    console.log("OriginalString without process:", str)
    const cleanStr = str.toLowerCase().replace(/\s/g, "")
    
    const reversedStr = cleanStr.split("").reverse().join("")
    console.log("OriginalString with process:", cleanStr)
    console.log("ReversedString:", reversedStr)
    return cleanStr === reversedStr
    /* if (str===reversedStr) {
        console.log("Given string is a palindrome")
    } else {
        console.log("Given string is not a palindrome")
    } */
}
console.log("'madam' is a palindrome:", isPalindrome("madam"))
console.log("'MaDam' is a palindrome:", isPalindrome("MaDam"))
console.log("'testleaf' is a palindrome:", isPalindrome("testleaf"))
console.log("'nurses run' is a palindrome:", isPalindrome("nurses run"))

/* isPalindrome("madam")
isPalindrome("MaDam")
isPalindrome("testleaf")
isPalindrome("nurses run") */
