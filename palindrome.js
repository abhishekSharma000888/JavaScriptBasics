const numbers = [121,1221,123];
for(let num of numbers){
    let isPalindrome = false;
    let original = num.toString();
    let reverse = original.split("").reverse().join("");
    if(original==reverse){
        isPalindrome = true;
    }
    if(isPalindrome){
        console.log(num + " is Palindrome");
    } else{
        console.log(num + " is not a Palindrome");
    }
}