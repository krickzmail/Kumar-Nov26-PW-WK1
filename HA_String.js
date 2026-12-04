function lengthOfLastWord(s) {
    let words = s.trim().split(/\s+/)
    console.log(words)
    console.log(words.length)
    let lastWord = words[words.length - 1] 
    console.log(lastWord)
    console.log(lastWord.length)
}
lengthOfLastWord("Hello World")


function lengthofFlymeString(t) {
    let words = t.trim().split(/\s+/)
    console.log(words)
    console.log(words.length)
    let lastword = words[words.length - 1]
    console.log(lastword.length)
} 
lengthofFlymeString("   fly me   to   the moon  ")


function isItAnagram(s1, s2) {
    let str1 = s1.toLowerCase().replace(/\s/g, "")
    console.log(str1)
    let sortedStr1 = str1.split("").sort().join("")
    console.log(sortedStr1)

    let str2 = s2.toLowerCase().replace(/\s/g, "")
    console.log(str2)
    let sortedStr2 = str2.split("").sort().join("")
    console.log(sortedStr2)
    if (sortedStr1===sortedStr2) {
        console.log("Given string is an Anagram")
    } else {
        console.log("Given string is not an Anagram")
    }
} 
isItAnagram("listen", "silent")
isItAnagram("hello", "world")
isItAnagram("dormitory", "dirty room")
