const str = "Automation Testing";
let vowel = 0;
let consonant = 0;

for(let ch of str){
    if('aeiou'.includes(ch.toLowerCase())) {
        vowel++;
    } else if(ch.toLowerCase() !== ' '){
        consonant ++;
    }
}
console.log(vowel + " count of vowels");
console.log(consonant + " count of consonant");
