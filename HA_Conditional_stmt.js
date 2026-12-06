function launchBrowser(browserName){
    if(browserName.toLowerCase() === "chrome"){
        console.log("Launching Chrome Browser")
    } else{
        console.log("Launching other Browser")
    }
}

function runTests(testType){
    switch(testType.toLowerCase()){
        case "smoke":
            console.log("Running Smoke Tests")
            break
        case "sanity":
            console.log("Running sanity Tests")
            break
        case "regression":
            console.log("Running Regression Tests")
            break
        default:
            console.log("Unknown test type")
    }
}

launchBrowser("ChroME")
runTests("abc")
runTests("ABC")
runTests("smoKE")
runTests("sANitY")
runTests("rEG")
runTests("rEGressiON")
