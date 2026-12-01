const str = "Automation Testing";
let vowel = 0;
let consonants = 0;

for(let ch of str){
    if(ch.toLowerCase() === 'a' || ch.toLowerCase() === 'e'
        || ch.toLowerCase() === 'i' || ch.toLowerCase() === 'o'
        || ch.toLowerCase() === 'u' ){
        vowel ++;
    } else if(ch !== " "){
        consonants ++;
    }
}

   console.log(vowel + " vowels count");
   console.log(consonants + " consonants count");