//JavaScript Classes
//Classes are introdcues from ES 6 in Engine
module.exports= class Person{

    age =24

    get location(){

        return "Canada"
    }


//create a object for class
// Constructor is a Mehttod it gets executed when create an object automatically

constructor(fName, laname)
{
    this.fistName = fName
    this.lastName = laname
    console.log(this.fistName+ this.lastName)
}

}

let classObj = new Person ()

let classObj1 = new Person ("Test","Method")

console.log(classObj.age)

// use getter method

console.log(classObj.location)

//how to call on class to anther class with export it with public

//module.exports = class person

//Importing and Exporting classes

//Inheritace in JAVA Script

//extends keyword and export and imprort is needed
