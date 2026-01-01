//sorting with Numbers and Sorting with String

let fruits = ["banana", "chiko","apple"]

fruits.sort ()

console.log(fruits)

console.log(fruits.reverse())

// only for string

let numbers1 = [12,14,3,25]

//console.log(numbers1.sort())
//Bubble sort in recursive manner

console.log(numbers1.sort((a,b)=>a-b))

console.log(numbers1.sort((a,b)=>b-a))