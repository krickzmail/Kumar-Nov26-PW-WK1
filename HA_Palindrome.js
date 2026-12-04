function palindrome(str){
    console.log("OriginalString without process:", str)
    str = str.toLowerCase().replace(/\s/g, "");
    
    let reversedStr = str.split("").reverse().join("")
    console.log("OriginalString with process:", str);
    console.log("ReversedString:", reversedStr)
    if (str===reversedStr) {
        console.log("Given string is a palindrome")
    } else {
        console.log("Given string is not a palindrome")
    }
}
palindrome("madam")
palindrome("MaDam")
palindrome("testleaf")
palindrome("nurses run");
