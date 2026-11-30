const str = "automation";
let charCount = new Map();

for (let ch of str) {
    
    if (charCount.has(ch)) {
        charCount.set(ch, charCount.get(ch) + 1);
    } else {
        charCount.set(ch, 1);
    }
}
console.log(charCount);