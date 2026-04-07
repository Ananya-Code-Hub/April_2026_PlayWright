let fruits=["apple","banana","grapes","pomogranate"]
console.log(fruits.sort())
let marks = [3,9,1,80]
console.log(marks.sort())
marks.sort(function(a,b){
    return a-b;
})
console.log(marks.sort((a,b)=> a-b))
    
