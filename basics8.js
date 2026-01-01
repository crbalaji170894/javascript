//Java Script Object

//Object is collection of properties

//person is object
const per = require('./basics9')
let person=
{
    firstName: "Balaji",
    lastName: "Ravi"
}

console.log(person.firstName)

//another way
console.log(person['lastName'])

//how to assign exiting value

person.firstName = "Nethran"

console.log(person.firstName)

person.gender= "Male"

console.log(person)

delete person.lastName

console.log(person)

//how to check property Exist or not

console.log('gender' in person)

//print values of all values from Person Object

for(let key in person)
{
    console.log(person[key])
}

let person2=
{
    firstName: "Balaji",
    lastName: "Ravi",
    fullName: function()
    {
       this.firstName + this.lastName
    }
}

//this represents current object

console.log(person2.fullName())