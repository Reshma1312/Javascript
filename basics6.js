let person={
    firstName:"Tim",
    lastName:"Joe",
    age:24,
    fullName:function()
    {
       console.log(this.firstName+this.lastName)
    }
}
console.log(person.fullName)
console.log(person.lastName)
console.log(person['lastName'])
console.log(person.firstName)
person.firstName="time dane"
console.log(person.firstName)

console.log(this.firstName+this.lastName)


person.gender="Male"
console.log(person)
delete person.gender
console.log(person)
console.log('gender' in person)
console.log('firstName' in person)


//for in loop
for(let key in person)
{
    console.log(person[key])
}

console.log(person.fullName)



