var scores = [12,13,14,15,16]
var evenscores = []
for(var i=0;i<scores.length;i++){
    if(scores[i]%2==0){
        evenscores.push(scores[i])
    }
}
console.log(evenscores)
var newFilterEvenscores = scores.filter(score=>score%2==0)
console.log(newFilterEvenscores)
