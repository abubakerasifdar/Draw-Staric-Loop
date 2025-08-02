// 30 line of code 15 line is the logical and other 15 lines is the general line.
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let loopPattern = '';
    let finalPattern = "";
    for (i = 1; i <= input; i++) {
        let j = 1;
        while(j==1) {
            loopPattern += "*";
            j++
        }
        finalPattern += loopPattern + "<br>"
    }
    let reverseoffinalPattern = finalPattern.split("<br>")
    let len = reverseoffinalPattern.length-1;
    let reversearrayoutput = '';
    for(k=0; k<=len; k++){
         reversearrayoutput += reverseoffinalPattern[len-k] + "<br>"
    }
    result = reversearrayoutput
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}