let currentInput="0";
let previousInput="";
let operator="";
const screen=document.getElementById("screen");
let shouldclear = true;
function appendNumber(num) {

    if (shouldclear){ 
        currentInput=num;
        shouldclear = false;
    }
    else{
        currentInput += num;
    }
    updateScreen()
}
function appendOperator(op){
    previousInput=currentInput;
    operator=op;
    currentInput=operator
    shouldclear = true;
    updateScreen()
}
function updateScreen(){
        screen.textContent=currentInput;
}
function calculate(){
    switch (operator) {
        case '+':
            currentInput = Number(previousInput) + Number(currentInput);
            break;
        case '-':
            currentInput = Number(previousInput) - Number(currentInput);
            break;
            case '/':
            currentInput = Number(previousInput) / Number(currentInput);
             break;
             case 'x':
            currentInput = Number(previousInput) * Number(currentInput);
                break;
        default:
            break;
    }
    updateScreen()
}
function clearScreen(){
    currentInput ="0";
    operator="";
    previousInput ="";
    shouldclear = true;
    updateScreen()
}