//Functions 
//Block of code to perfrom actions which i called Fucntions

// keyword  is function then functionname and parameters

//call the function

function add(a,b)
{
    return a+b

}

let sum =add(2,4)
console.log(sum)

//Dont have name anonymous Fucntion

let sumof = function(c,d)
{
    return c+d
}

//or

let sumOfIntegers = (e,f)=> e+f



console.log(sumOfIntegers(5,6))

//global variable and local variable 

function test(a) {

    if (true) {
        
        const marks = 100;
        
        // local variable declartion
    
        

        console.log(marks)
    }

    //console.log(a)
}


test(10)

// var function scope

// let block level scope
