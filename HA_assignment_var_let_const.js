/*  Quick Recap:
var a = 10; var a = 20
let b = 20; b =30
const c = 30 */

const browserVersion = "chrome"

function getBrowserVersion() {
    var browserVersionlocalvar = "chrome123"
    let browserVersionlocallet = "chrome456"

    if (browserVersion === "chrome") {
        var browserVersionlocalvar = "chrome_var updated" //redeclared & reassigned
        browserVersionlocallet = "chrome_let updated" //reassigned
        console.log(browserVersion) // due to global level declaration, it can be accessed anywhere
        console.log("Inside block: ", browserVersionlocalvar) // used var so it can be accessed out side of this block
        console.log("Inside block: ", browserVersionlocallet) // used let it can be accessed within this block
    }
    browserVersionlocallet = "chrome456_extended" // reassigned since need to access it outside of the block
    console.log("Outside block, inside function:", browserVersionlocalvar)
    console.log("Outside block, inside function:", browserVersionlocallet)
}
getBrowserVersion()