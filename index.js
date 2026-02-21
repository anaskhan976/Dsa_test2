//1  Swap Two Numbers (Without Third Variable)



let a = 5;
let b = 10;

[a, b] = [b, a];

console.log("a =", a);
console.log("b =", b);

// 2️⃣ Check Divisible by Both 3 and 5

// Return true if number is divisible by both.


function isDivisibleBy3And5(num) {  
  return (num % 3 === 0) && (num % 5 === 0);
}


const input1 = 15;
const output1 = isDivisibleBy3And5(input1);
console.log(`Input: ${input1}`);
console.log(`Output: ${output1}`); 






// Input: 15
// Output: true

// 3️⃣ Find First Element Greater Than 10

// Return the first element in array greater than 10.

let greater=[3, 7, 12, 5, 20];
for (let i = 0; i < greater.length; i++) {
  if(greater[i]>10){
    console.log(greater[i]);
  }
}



// Input: [3, 7, 12, 5, 20]
// Output: 12

// 4️⃣ Repeat String N Times

// Repeat a string N times without using repeat().

// Repeat a string N times without using repeat()

let repe = "Hi";
let times = 3;

let result = "";

for (let i = 0; i < times; i++) {
  result += repe;
}

console.log(result); 



// Input: "Hi", 3
// Output: "HiHiHi"

// 5️⃣ Count Words in a Sentence

// Count number of words in a string.

// Input: "I love MERN stack"
// Output: 4

// 6️⃣ Check if Array is Empty

// Return true if array has no elements.
// Check if Array is Empty
// Return true if array has no elements.

let arr1 = [];

let isEmpty;

if (arr1.length === 0) {
  isEmpty = true;
} else {
  isEmpty = false;
}

console.log(isEmpty); 

// Input: []
// Output: true

// 7️⃣ Find Index of Element (Without indexOf)

// Return index of given element manually.


let arr= [5, 8, 2, 9];
let match= 2;

let left=0;
let right = arr.length-1;

while(left<=right){
  let middleIndex = Math.floor((left + right));
  let middleElement = arr[middleIndex];
  
    if(match==middleElement){
    console.log(middleIndex, "index");
    break;
    }else if(middleElement > match){
      right = middleIndex - 1;
    }else if(middleElement<match){
        left=middleIndex +1;
    }
}

// Input: [5, 8, 2, 9], find 2
// Output: 2

// 8️⃣ Remove First Element of Array

// Remove first element without using shift().

let rem = [10, 20, 30, 40];





// Input: [10, 20, 30, 40]
// Output: [20, 30, 40]

// 9️⃣ Check if String Starts With Vowel

// Return true if first character is vowel.

// Input: "Apple"
// Output: true

// 🔟 Find Sum of Digits of a Number

// Add digits of a number.

let digits = [1, 2, 3, 4];
let count = 0;

for (let i = 0; i < digits.length; i++) {
  count = count + digits[i];
}

console.log(count); 
// Input: 1234
// Output: 10