const Person = require("./basics7");

class Pet extends Person
{
    get location()
    {
    return "USA"

    }
constructor(firstName,lastName)
{
    super(firstName,lastName)
}
}
let pet=new Pet("sam","san")
console.log(pet.fullName())
console.log(pet.location)
