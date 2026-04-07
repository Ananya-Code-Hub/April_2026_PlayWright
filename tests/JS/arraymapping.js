//Create new array with evennumbers and multiply each value with 3
let scores =[2,3,4,5,6,7]
/*let newFilterEvenScores = scores.filter(score=>score%2==0)
console.log(newFilterEvenScores)
let mappedArray=newFilterEvenScores.map(score=>score*3)
console.log(mappedArray)
let totalval=mappedArray.reduce((sum,val)=>sum+val,0)
console.log(totalval)*/
let sumvalue = scores.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)



