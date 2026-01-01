//array is an collection of data elements in one container called arrays

let marks=Array(6)

//marks variable hold six values

//instead driectly store the values

let marks1 = new Array(60, 80, 75, 75, 82)

//console.log(marks)

//or

var totalMarks= [60, 80, 75, 75, 82]

console.log(totalMarks[3])

console.log(totalMarks.length)


//push is the methodd to append new element into array

totalMarks.push(100)

totalMarks.push(103)

console.log(totalMarks)

totalMarks.pop()

console.log(totalMarks)

//unshit method to add value in begining af array

totalMarks.unshift(100)

console.log(totalMarks)

console.log(totalMarks.indexOf(100))

console.log(totalMarks.includes(129)) //includes method helps to find value is present are not

// slices -> to make sub arrays start index and end index

let submarks= totalMarks.slice(1,3)

console.log(submarks)

//using for loop we can iterate arrays

let sum =0
for (let i=1; i<totalMarks.length;i++)
{

    sum = sum+totalMarks[i]
}

console.log(sum)

