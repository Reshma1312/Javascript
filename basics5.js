let day="tuesday"
console.log(day.length)//7

let subDay=day.slice(0,4)//excluding 4
console.log(subDay)

console.log(day[1])

let splitDay=day.split("s")
console.log(splitDay[0])
console.log(splitDay[1])
console.log(splitDay)

let date="23"
let nextdate="27"
let diff=parseInt(nextdate)-parseInt(date)
console.log(diff)

let newQuote=day+" is funday"
console.log(newQuote)

let val=newQuote.indexOf("day")
console.log(val)

let value=newQuote.indexOf("day",5)
console.log(value)

let count=0
while(val!==-1)
{
    console.log(val)
    count++;
    val=newQuote.indexOf("day",val+1)
}
console.log(count)
console.log(val)
