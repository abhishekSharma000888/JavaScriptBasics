const str = "New String to Count Character";
const map = new Map;
for(let ch of str){
    if(ch === " "){
        continue;
    }
    ch = ch.toLowerCase();
    if(map.has(ch)){
        map.set(ch,map.get(ch) +1);
    } else{
        map.set(ch,1);
    }
}
console.log(map);