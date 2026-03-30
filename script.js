function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}

//funzione calculate
function calculate(a, b, operation){
    return operation(a,b);

}

console.log (calculate(10,5, add));
console.log (calculate(10,5, subtract));
console.log (calculate(10,5, multiply));
console.log (calculate(10,5, divide)); 



function creaConvertitoreValuta(tassoCambio){
    return function(importo){
        return importo * tassoCambio;
    };
}

const euroinDollari = creaConvertitoreValuta(10.5);
console.log(euroinDollari(100)); 