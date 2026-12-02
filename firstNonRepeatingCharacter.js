const str = "aabbcdeef";
for (let ch of str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (ch === str[i]) {
            count++;}}
    if (count === 1) {
        console.log(ch);
        break;
    }
}