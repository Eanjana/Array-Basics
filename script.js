//1) Function that returns prime numbers from an input array
console.log("1. Prime Numbers Array");


function primeNumbers(arr) {
  let prime = [];

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    let isPrime = true;

    if (num <= 1) continue;

    for (let j = 2; j < num; j++) {
      if (num % j === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      prime.push(num);
    }
  }
  return prime;
}
console.log(primeNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));



//2) Write a function that filters out even numbers and doubles the remaining ones using filter() and map().
console.log("2. filter() and map()");

function doubleOddNumbers(arr) {
  return arr.filter((num) => num % 2 !== 0).map((num) => num * 2);
}
console.log(doubleOddNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));



//3) Write a function  that merges two objects into a new object using the spread operator
console.log("3. Merging using Spread Operator");



function mergeObjects(obj1, obj2) {
  return {
    ...obj1,
    ...obj2,
  };
}

//creating objects to merge
const a = {
  name: "Anjana",
  age: 25,
  isStudent: true,
};

const b = {
  place: "Kannur",
  isStudent: true,
};

//merging

console.log(mergeObjects(a,b));



// 4) Write a function that calculates the sum of even numbers using filter() and reduce()
console.log("4. Sum of even numbers using filter() and reduce()");


function sumOfEvenNumbers(arr){
    return arr
    .filter(num => num%2 == 0)
    .reduce((total,num) => total + num, 0);
}

console.log(sumOfEvenNumbers([1,2,3,4,5,6,7,8,9,10]));


//5) Write a function that finds the maximum number in an array  Use a for loop to compare each element
console.log("5. Maximum number in an array using loop");


function MaxFind(arr){
    let max = arr[0];

    for(let i=1; i<arr.length;i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }

    return max;
}

console.log(MaxFind([24,35,8,20]));


//6) Write a function that returns an array of common elements between two arrays
console.log("6. Return common elements between two arrays");

function commonElements(arr1, arr2){
    let common = [];

    for(let i=0; i<arr1.length; i++){
        for(let j =0; j<arr2.length; j++){
            if(arr1[i]===arr2[j]){
                common.push(arr1[i]);
                break;
            }
        }
    }
    return common;
}
console.log(commonElements([1,3,4,2,6],[2,4,7,8,3]));


// 7) List and explain various array methods available in JavaScript. For each method, provide a brief description and an example
console.log("7. JavaScript Array Methods Examples");



console.log("1.push()");
//push() - adds element at the end
let arr = [2, 3, 4];

arr.push(5);
console.log(arr);

// -----------------


console.log("2.pop()");
//pop() - removes the last element
let arr2 = [4,5,6,7];

arr2.pop();
console.log(arr2);

// -----------------


console.log("3.unshift()");
//unshift() - adds element at the beginning
let arr3 = [7,8,9];

arr3.unshift(6);
console.log(arr3);

// -----------------


console.log("4.shift()");
//shift() - removes first element
let arr4 = [10,12,13,14,15,16];

arr4.shift();
console.log(arr4);

// -----------------


console.log("5.forEach()");
//forEach() - loops through array (does not return new array)

arr4.forEach(function(num){
    console.log(num);
});

// -----------------


console.log("6.map()");
//map() - creates a new array by modifying values

let doubled = arr4.map(function(num){
    return num*2;
});
console.log(doubled);

// -----------------


console.log("7.filter()");
// filter() - creates a new array with matching condition

let evenNumbers = arr4.filter(function(num){
    return num % 2 === 0;
});
console.log(evenNumbers);

// -----------------


console.log("8.reduce()");
//reduce() - reduces array to a single value

let sum = arr4.reduce(function(total,num){
    return total+num;
},0);

console.log(sum);
