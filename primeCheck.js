const numbers = [1,3,4,5,6,99,111];
for(let num of numbers){
    let isPrime = true;
    if(num<=1){
        isPrime = false;
    }
    for(let i=2;i<=Math.sqrt(num);i++){
        if(num%i==0){
            isPrime = false;
        }
    }
    if(isPrime){
        console.log(num + " is Prime");
    } else {
        console.log(num + " is not Prime");
    }
}

