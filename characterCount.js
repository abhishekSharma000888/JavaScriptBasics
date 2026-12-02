const str = "Hello World";
const map = new Map();
for(let ch of str){
    ch = ch.toLowerCase();
    if(ch === " "){
        continue;
    }
    if(map.has(ch)){
        map.set(ch,map.get(ch)+1);
    } else{
        map.set(ch,1);
    }
}
console.log(map);