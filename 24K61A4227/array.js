// let arr = [2, 5, 16, 27, 31, 4];

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 == 0) {
//         console.log(arr[i] + " is Even");
//     } else {
//         console.log(arr[i] + " is Odd");
//     }
// }

let arr = [2,4,6,8,10]
console.log(arr.length)

arr.push(27)
console.log(arr)

arr.pop()
console.log(arr)

arr.unshift(16)
console.log(arr)

arr.shift()
console.log(arr)

let index = arr.indexOf(8)
console.log(index)

let exists = arr.includes(16)
console.log(exists)

let result = arr.join(" ");
console.log(result)

arr.reverse()
console.log(arr)

let numbers = [10, 8, 6, 4, 2];
numbers.sort((a, b) => a - b);
console.log(numbers);
let newarr = [1,3,5,7,9]
let newArr = arr.slice(1,2)
console.log(newArr)