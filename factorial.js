const numbers = [5,7,6];
for(let num of numbers) {
    let fact = 1;
    for(let i=num; i>0; i--){
        fact = fact*i;
    }
    console.log(fact + "factorial of the number: " + num );
}
