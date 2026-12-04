function palindrome(str){
    console.log("OriginalString without process:", str)
    str = str.toLowerCase().replace(/\s/g, "");
    
    let str1 = str.split("").reverse().join("")
    console.log("OriginalString with process:", str);
    console.log("ReversedString:", str1)
    if(str===str1){
        console.log("Given string is a palindrome")
    } else{
        console.log("Given string is not a palindrome")
    }
}
//palindrome("madam")
//palindrome("MaDam")
//palindrome("testleaf")
palindrome("nurses run");
