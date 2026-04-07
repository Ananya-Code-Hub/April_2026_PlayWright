var marks = [12,13,40,34,50]
console.log(marks[2])
marks[3]=41
console.log(marks[2])
console.log(marks)
console.log(marks.length)
marks.push(65)
console.log(marks)
marks.pop()
console.log(marks)
marks.unshift(12)//add the number at the begining
console.log(marks)
console.log(marks.indexOf(40))
//check element is present
console.log(marks.includes(120))
console.log(marks)
//sub Array
subMarks = marks.slice(2,5)
console.log(subMarks)
//print list of array
for(let i=0;i<marks.length;i++){
    console.log(marks[i])
}
//sum of the elements in the array
var sum=0
for(let i=0;i<marks.length;i++){
    sum = sum + marks[i]
    
}
console.log(sum)
//reduce filter map
let total = marks.reduce((sum,mark)=>sum+mark,0)
console.log(total)





