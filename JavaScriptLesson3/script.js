// 1)

function sum(...numbers){
    let numbersSum = 0;
    for(let item of numbers){
        numbersSum += item;
    }
    return numbersSum;
};

let sumResult1 = sum(10, 50, 6, 7, 8, 11, 6, 3, 9);
console.log(sumResult1);

// 2)

let user = {
    firstname: 'giorgi',
    lastname: 'saakadze',
    isloggedin: true 
};

function sentenceGeneration(){
    if (user.isloggedin === true){
        console.log(`${user.firstname} ${user.lastname}`);
    } else {
        console.log('false');
    }
};

sentenceGeneration();

// 3) 

function calculate(number){
    if (number % 2 === 0){
        console.log('this number is even');
    } else {
        console.log('this number is odd');
    }
};

calculate(3);