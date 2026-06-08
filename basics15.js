function greet()
{
    let name="Reshma"
    function displayName()
    {
        return "Hai"+" "+name
    }
    return displayName;//clousure functionality.calls the function displayName
}
const g1=greet()
console.log(g1)
console.log(g1())

let a=10//global scope
function outer()
{
    const outerval="Hello"//outer scope
    function inner()
    {
        const val1="Hai"//inner scope
        console.log(outerval)
        console.log(val1)
        //console.log(a)

    }
    inner()
    console.log(a)

}
outer()