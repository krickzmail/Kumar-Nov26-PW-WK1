function lengthofLastWords(s) {
    //let words = s.split(" ")
    let words = s.trim().split(/\s+/)
    console.log(words)
    console.log(words.length)
    let lastWord = words[words.length - 1] //words[1]
    console.log(lastWord)
    console.log(lastWord.length)
}
lengthofLastWords("Hello World")


function lengthofFlymeString(t) {
    let words = t.trim().split(/\s+/)
    console.log(words)
    console.log(words.length)
    let lastword = words[words.length - 1]
    console.log(lastword.length)

} lengthofFlymeString("   fly me   to   the moon  ")


function isItAnangram(s1, s2) {
    let str1 = s1.toLowerCase().replace(/\s/g, "")
    console.log(str1)
    let sortstr1 = str1.split("").sort().join("")
    console.log(sortstr1)

    let str2 = s2.toLowerCase().replace(/\s/g, "")
    console.log(str2)
    let sortstr2 = str2.split("").sort().join("")
    console.log(sortstr2)
    if (sortstr1===sortstr2){
        console.log("Given string is an Anangram")
    } else{
        console.log("Given string is not an Anangram")
    }


} isItAnangram("listen", "silent")
isItAnangram("hello", "world")
isItAnangram("dormitory", "dirty room")
