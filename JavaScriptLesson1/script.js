let someNumber = 100;

if (someNumber < 50){
    console.log('<50');
} else if(someNumber > 20){
    console.log('>20');
} else {
    console.log("error");
};

let conditionResult = someNumber < 50 ? '<50' : someNumber > 20 ? '>20' : 'error';
console.log(conditionResult);

let someName = "Mariam";
let conditionResult2 = someName === "Mariam" ? 'true' : 'false';
console.log(conditionResult2);
