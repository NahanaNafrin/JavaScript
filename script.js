let numbers=[24,9,8,7,57,34];
let largestnumber=numbers[0];
for(let i=1;i<numbers.length;i++){
    if(numbers[i]>largestnumber){
        largestnumber=numbers[i]
    }
}
console.log(`larest number from the array=${largestnumber}`)