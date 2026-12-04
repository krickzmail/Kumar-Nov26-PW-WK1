function lengthOfLastWord(s) {
    const words = s.trim().split(/\s+/);
    return words[words.length - 1].length;
}
console.log(lengthOfLastWord("Hello World"))
console.log(lengthOfLastWord("   fly me   to   the moon  "))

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
