function palindrome(str){
    console.log("OriginalString without process:", str)
    const cleanStr = str.toLowerCase().replace(/\s/g, "");
    
    let reversedStr = cleanStr.split("").reverse().join("")
    console.log("OriginalString with process:", cleanStr);
    console.log("ReversedString:", reversedStr)
    if (cleanStr===reversedStr) {
        console.log("Given string is a palindrome")
    } else {
        console.log("Given string is not a palindrome")
    }
}
palindrome("madam")
palindrome("MaDam")
palindrome("testleaf")
palindrome("nurses run");
