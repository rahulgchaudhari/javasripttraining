//Calculate the sum of even numbers between 1 and 100.
let sumOfEvenNumer=0;

/*for(let i=1; i<=100; i++){
    if(i%2==0){
      sumOfEvenNumer +=i  
    }
};
console.log("sum of even numbers between 1 and 100 :"+ sumOfEvenNumer);
*/

for(let i=2;i<=100; i +=2){
    sumOfEvenNumer +=i
}
console.log("the sum is :" +sumOfEvenNumer)