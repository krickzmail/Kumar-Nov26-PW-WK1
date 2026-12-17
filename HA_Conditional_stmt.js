function launchBrowser(browserName){
    let cleanBrowserName = browserName.toLowerCase()
    if (cleanBrowserName === "chrome") {
        console.log("Launching Chrome Browser")
    } else if (cleanBrowserName === "edge") {
        console.log("Launching edge Browser")
    } else if (cleanBrowserName === "firefox") {
        console.log("Launching firefox Browser")
    } else {
        console.log("Launching other Browser")
    }
}

function runTests(testType){
    switch (testType.toLowerCase()) {
        case "smoke":
            console.log("Running Smoke Tests")
            break
        case "sanity":
            console.log("Running Sanity Tests")
            break
        case "regression":
            console.log("Running Regression Tests")
            break
        default:
            console.log("Unknown Test Type")
    }
}

launchBrowser("ChroME")
launchBrowser("EdGe")
launchBrowser("FiReFoX")
launchBrowser("FiReFo")
runTests("abc")
runTests("ABC")
runTests("smoKE")
runTests("sANitY")
runTests("rEG")
runTests("rEGressiON")
