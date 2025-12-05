// 1)
for (let item = 5; item <= 100; item++){
    console.log(item); 
};

// 2)
let array1 = [1, 2, 4, -1, -3, 8, 7, 0, -5, 18, 12];

for (let item of array1){
    if (item > 0 && item < 10){
    console.log(item);
    }
};

// 3)
let array2 = [1, 2, 3, 4, 5];
let sum = 0;

for (let el of array2){
    sum += el;
}
console.log(sum);

// 4)

let aM = sum / array2.length;

console.log(aM);

// 5)

let user = {
  firstname: "giorgi",
  lastname: "smith",
  age: 25,  
  studentstatus: "active"
};

console.log(user.studentstatus);

// 6)

let user2 = {
    name: 'anna',
    age:  20,
    studentstatus: 'active'
};

if (user2.age < 18 && user.studentstatus == 'active'){
    console.log('hello user');
} else if (user2.name == 'levani'){
    console.log('hello levani');
} else if (user2.studentstatus == 'active'){
    console.log('is active');
} else {
    console.log('error')
};

let conditionResult2 = 
user2.age < 18 && user2.studentstatus === 'active' ? 'hello user': user2.name === 'levani' ? 'hello levani' : user2.studentstatus === 'active' ? 'is active' : 'error';

console.log(conditionResult2);

// 7)

let array6 = [2, 3, 5, 10, 25, 24, 11, 100, 6, 7, 10];

for (let e of array6){
    if (e % 2 == 0){
        console.log(e);
    }
};


// 8)

let users = [
    {username: 'giorgi', status: false},
    {username: 'levani', status: false},
    {username: 'anna', status: true}
]

for (let a of users){
    if (a.status === true){
        console.log(a.username);
    };
};

// 9)

let array7 = [32, 14, null, '40', 50];

for (let item of array7){
    if (typeof item === 'number' && item % 5 === 0){
        console.log(item);
    }
};

// 10)

let array8 = [ [2, 3, 5, 11], [1, 35, 11], [12, 36, 24] ];

for (let i of array8){
    for (let j of i){
        if (j > 30){
            console.log(j);
        }
    }
};