// 1)
let array1 = [14, 150, 'css', null, 'javascript', 25];
let array1Changed = array1.map((item) => typeof item === "number" ? Math.pow(item, 2) : typeof item === "string" ? item.toUpperCase() : item);

console.log(array1Changed);

// 2)
// let capitalOfGeorgia = prompt('Capital of Georgia?');
// let capitalTbilisi = 'tbilisi';

// if (capitalOfGeorgia.toLowerCase() !== capitalTbilisi){
//     alert ('Your answer is Incorrect');
// } else {
//     alert ('Your answer is Correct');
// };

// 3)

let array2 = ['hello1', 14, 24, 'hello2'];
let array2Sliced = array2.slice(1,3);

console.log(array2Sliced);

// 4)

let languages = ['html', 'css', 'javascript', 'python', 'php'];
let filteredLanguages = languages.filter((item) => item.length > 3);

console.log(filteredLanguages);

// 5)

let words = ['Madrid', 'rome', 'Milan', 'berlin'];
let filteredWords = words.filter((item) => item.includes('m') || item.includes('M'));

console.log(filteredWords);

// 6)

let link = "https://google.com";

function inclusion(link){
    if (link.includes('https://')){
        return('Yes, it includes') 
    } else {
        return('No, it does not include') 
    }
};

console.log(inclusion(link));

// 7)

let array7 = [5, 4, 3, 2, 1];
let multipliedArray7 = array7.map((item) => item * item);

console.log(multipliedArray7);

// 8)

let stringTotal = '12345';
let stringToArray = stringTotal.split('');
let numberSum = stringToArray.reduce(function(accumulator, currentValue){
    return accumulator + parseInt(currentValue);
}, 0)

console.log(numberSum);

// 9)

let arrayTotal = [4, 6, 10, 42].reduce(function(accumulator, currentValue){
    return accumulator + currentValue;
}, 0);

console.log(arrayTotal);

// 10)

let arr1 = [1, 2];
let arr2 = [3, 4];
let arr3 = [5, 6];

let joinedArrays = arr1.concat(arr2, arr3);

console.log(joinedArrays);

// 11)

let secondToLast = joinedArrays.splice(-2, 1, 'strawberry');
console.log(joinedArrays);

// 12)

let info = 'good day';

let infoChanged = info.slice(5, 8);
console.log(infoChanged);

// 13)

function stringLength(string1){
    return string1.length
};

console.log(stringLength('summer'));

// 14)

let newArray = [5, 25, 89, 120, 36];
newArray.push('javascript', 'python');

console.log(newArray);

newArray.unshift('html', 'css')

console.log(newArray);

console.log(newArray.length);

let newArrayReduced = newArray.splice(0, 1) && newArray.splice(-1, 1);
console.log(newArray);

// 15) 

let fruitsBasket = ['orange', 'banana', 'kiwi'];
console.log(fruitsBasket.length);

fruitsBasket.push('apple', 'pineapple')
console.log(fruitsBasket);

fruitsBasket.unshift('watermelon');
console.log(fruitsBasket);
console.log(fruitsBasket.length);

fruitsBasket.splice(2, 0, 'mango');
console.log(fruitsBasket);

let fruitsBasketReduced = fruitsBasket.splice(0, 1) && newArray.splice(-1, 1);
console.log(fruitsBasket);

console.log(fruitsBasket.length);

// 16)

let array16 = [1, 2, 3, 4, 5];
array16.splice(3, 0, 'a', 'b', 'c');
console.log(array16);

// 17)

let array17 =  [15, 100, 25, 10, 36];
array17.splice(3, 1);
console.log(array17);

// 18)

let array18 = [ 1, 2 , 3 , 4, 5];
array18.splice(2, 1, 'three');

console.log(array18);

// 19)

let array19 = [14, 150, 'css', null, 'javascript', 25];
let array19Changed = array19.map((item) => typeof item === "number" ? Math.pow(item, 2) : typeof item === "string" ? item.toUpperCase() : item);

console.log(array19Changed);

// 20)

let array20 = [12, 25, 3, 6, 8, 14, 7, 23];
let array20Multiplied = array20.map((item) => item / 3);

console.log(array20Multiplied);

// 21)

let array21 =['apple', 'orange', 'mango', 'kiwi'];
array21.splice(2, 0, 'strawberry', 'avocado');

console.log(array21);

// 22)

let numbers = [12, 56, 18, 35, 10];
let filteredNumbers = numbers.filter((item) => item % 2 === 0);

console.log(filteredNumbers);

// 23)

let array23 = [1, 2, 3, 4, 5].reduce(function(accumulator, currentValue){
    return accumulator * currentValue;
}, 1);

console.log(array23);

