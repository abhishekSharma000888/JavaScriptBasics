
let first = 0;
let second = 1;
let maxAttempt = 5;
for(let i=0; i<maxAttempt; i++){
    console.log(first);
    let next = first + second;
    first = second;
    second = next;
}