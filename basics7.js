module.exports=class Person
{
    constructor(firstName,lastName)
    {
        this.firstName=firstName
        this.lastName=lastName
    }
    fullName()
    {
        console.log(this.firstName+this.lastName)
    }

    age=25
    get location()
    {
        return 'canada'
    }
}

/*let person=new Person()
console.log(person.age)
console.log(person.location)
let person1=new Person("tim","joseph")
console.log(person1.fullName())

let person2=new Person("chris","john")
console.log(person2.fullName())*/