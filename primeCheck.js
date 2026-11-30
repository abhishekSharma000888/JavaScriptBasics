const numbers = [7,3,36,57,60,1,0];

for(let num of numbers){
    let isPrime = true;
    if(num <=1){
        isPrime = false;
        break;
    }
    for(let i=2; i<=Math.sqrt(num); i++){
        if(num%i==0){
            isPrime = false;
        }
    }
    if(isPrime){
        console.log(num + "is Prime");
    } else {
        console.log(num + "is not Prime");
    }
}