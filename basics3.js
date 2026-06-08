//array declaration
var marks= Array(6)// empty array

var marks=new Array(20, 40, 35,10,27,100)

var marks=[20,40,35,10,27,100]

console.log(marks[2])

marks[3]=14
console.log(marks)
console.log(marks.length)//length of array

//push
marks.push(65)// adds an element at the end of the array
console.log(marks)

//pop
marks.pop()//deletes an element at the end of the array
console.log(marks)

//unshift
marks.unshift(12)//to add an element athe beginning of the array
console.log(marks)

//shift
marks.shift()//to remove an element from the beginning of the array
console.log(marks)

console.log(marks.indexOf(100))// to find the index of the elements in an array

console.log(marks.includes(100))//to check if an element is present or not in an array

submarks=marks.slice(2,5)// 5th index will be excluded.creates a subarray
console.log(submarks)

var sum=0
for(let i=0;i<marks.length;i++)
{
    console.log(marks[i])
    sum=sum+marks[i]
}
console.log("Sum is ="+sum)


//reduce()
let total=marks.reduce((sum,m)=>sum+m,0)
console.log("sum using reduce method="+total)

let average=marks.reduce((avg,m)=>avg+m/marks.length,0)
console.log("average using reduce method "+average)

let evenscores=[]
let scores=[12,13,14,16]
for(let i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
        evenscores.push(scores[i])

    }

}
console.log(evenscores)


//19-05-2016
//filter
let newFilterEvenscores=scores.filter(score=>score%2==0)
console.log(newFilterEvenscores)

//map()
let mappedArray=newFilterEvenscores.map(score=>score*3)
console.log(mappedArray)

let totalval=mappedArray.reduce((sum,val)=>sum+val,0)
console.log(totalval)

var scores1=[12,13,14,16]
let sumvalue=scores1.filter(score=>score%2==0).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)

//STRINGARRAYS

let fruits=["banana","mango","apple","grapes"]
//sort()-sorts in alphabetical order
console.log(fruits.sort())

//reverse()-prints array in descending order
console.log(fruits.reverse())

var scores2=[12,3,19,16,14]
console.log(scores2.sort())

console.log(scores2.sort((a,b)=>a-b))

console.log(scores2.sort((a,b)=>b-a))//sort numbers in descending order

