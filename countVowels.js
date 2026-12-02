const str = "Javascript";
let countVowels = 0;
let countConsonants = 0;

for(let ch of str){
    ch = ch.toLowerCase();
 if(ch === ("a" || "e" || "i" ||"o"||"u")){
        countVowels ++;
    } else if(ch ===" "){
        continue;
    } else {
     countConsonants ++;
 }
}
console.log("Vowel count: "+ countVowels);
console.log("Consonant count: "+ countConsonants);