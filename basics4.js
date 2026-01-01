//array give 3 powerful functions reduce, filter, map

//reduce method to sum of values from in array && perfrom operation in all values fromarray

//Anonymous fucntions

let sum =0

var marks= [60, 80, 75, 75, 82]

let total=marks.reduce((sum,marks)=>sum+marks,0)

console.log(total)

console.log(sum)

//Take how to get even numbers

let scores = [12,14,15,17,18]

console.log(scores)

let newScores = scores.filter(scores=>scores%2==0)

console.log(newScores)

//map fucntions ->it maps every eleement from array map another element

let mappedArray= scores.map(scores=>scores*3)

console.log(mappedArray)

//reducce perform action from an array
// filterr is bases on condition it filters value fromaa n arrray
//map is mapped to new value with all element in an aray

// let mappedArray1=scores.filter(scores=>scores%2==0).scores.map(scores=>scores*3)

// console.log(mappedArray1)


//Array function chaining

let scores1 = [12,14,15,17,18]

// even number *3  and sum

let sumValue= scores1
.filter(scores1 => scores1 %2 ==0)
.map(scores1 => scores1*3)
.reduce((acc,score) => acc+score , 0);


console.log(sumValue)




let evenNumebrs = scores1.filter(scores1 => scores1%2==0);

let mappedValue = evenNumebrs.map(evenNumebrs=> evenNumebrs*3);

let value = mappedValue.reduce((a,b) => a+b , 0);

console.log(value)

