const cal = document.querySelectorAll ('.calculatorcontainer button');
let inputBox = document.getElementById('input');
console.log(cal);

//loop thru the btns
cal.forEach((btn) => {
    btn.addEventListener("click", () => {
        let buttonsContent = btn.textContent;
       if (buttonsContent === "AC") {
        clearData()
       }else if (buttonsContent === "=") {
        Evaluate()
       } else if (buttonsContent === "+/-"){
        clearOne()
       }
       else{
        appendValue(buttonsContent)
       }
    })
})

//fctn to clear data in input
const clearData = () => {
    inputBox.value = ""
};

//append value to input -to show contents on input
const appendValue = (buttonsContent) => {
    // let inputValue = inputBox.value;
    inputBox.value += buttonsContent;
};
// run calculations
const Evaluate = () => {
    let inputBox = inputBox.value;
    inputBox.replace(/%/g, '100');
    try {
        inputBox.value = eval(inputBox);
    } catch (e) {
        inputBox.value = "invalid expression";
    }  
};
//clear from left
const clearOne = () => {
    let inputData = inputBox.value;
    inputData.value = inputData.slice(0, -1)
}