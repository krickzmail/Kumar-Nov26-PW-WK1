/*  Quick Recap:
var a = 10; var a = 20 // redeclared
let b = 20; b =30 // reassigned
const c = 30   // cannot be redeclared and cannot be reassigned
*/

// Top-level constant
const browserName = "chrome"
// browserName = "edge" // TypeError: Assignment to constant variable

function getBrowserVersion() {
    
    // Function scope variables
    var browserVersionLocalVar = "chrome123"
    let browserVersionLocalLet = "chrome456"

    if (browserName === "chrome") {

        // var can be redeclared and reassigned
        var browserVersionLocalVar = "chrome_var updated"
        
        // let can be reassigned
        browserVersionLocalLet = "chrome_let updated"
        
        // Block-scoped variable
        let insideOnly = "I exist only inside the if block"
        console.log("Top-level constant: ", browserName) // declared at the top level, accessible throughout the script
        console.log("Inside block var: ", browserVersionLocalVar) // used var so it can be accessed outside this block
        console.log("Inside block let: ", browserVersionLocalLet) // let declared at function level, accessible throughout the function
        console.log("Inside block only: ", insideOnly)
    }
    console.log("Outside block, inside function var: ", browserVersionLocalVar)
    console.log("Outside block, inside function let: ", browserVersionLocalLet)
    // console.log("Inside block only: ", insideOnly) // ReferenceError: insideOnly is not defined
}
getBrowserVersion()
