const str = "JavaScript Is FUN";

let upperCaseCount = 0;
let lowerCaseCount = 0;
for(let ch of str){
    if(ch === ch.toUpperCase()){
        upperCaseCount ++;
    } else{
        if(ch === ch.toLowerCase()){
            lowerCaseCount ++;
        }
    }
}
console.log(" Uppercase character count: "+ upperCaseCount);
console.log(" Lower Case character count: " + lowerCaseCount);