function add(a,b)//parameterised function
{
    return a+b
}
let sum=add(3,4)//function call
console.log(sum)


//Anonymous methods
let sumOfIntegers=function(c,d)
{
    return c+d
}
console.log(sumOfIntegers(2,3))

//Arrow functions
let sumOfNumbers=(c,d)=>c+d
console.log(sumOfNumbers(2,3))


