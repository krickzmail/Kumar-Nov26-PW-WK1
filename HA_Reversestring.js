function reverseString(str) {
    let reverseString = ""
    // str t-0 e-1 s-2 t-3 l-4 e-5 a-6 f-7
    //str.length =8

    for (let i = str.length - 1; i >= 0; i--) {
        reverseString = reverseString + str[i]
    }
    console.log(reverseString)
}
reverseString("testleaf")
reverseString("PlayWright")