function palindrome(str){
    let str1 = str.split("").reverse().join("")
    console.log(str1)
    if(str===str1){
        console.log("Given string is a palindrome")
    } else{
        console.log("Given string is not a palindrome")
    }
}
palindrome("madam")