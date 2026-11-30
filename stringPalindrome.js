
const original = "Madam";
const reverse = original.split("").reverse().join("");

if((original).toLowerCase() == (reverse).toLowerCase()){
    console.log("The given string is Palindrome.");
} else{
    console.log("The given string is not a Palindrome.");
}