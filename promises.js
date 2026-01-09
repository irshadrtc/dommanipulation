function delay(times){
    return new Promise(resolve =>{
        setTimeout(()=>{
           resolve();
        },times);
    })
}

console.log("start");
delay(2000).then(()=>{
 console.log("2 second has done");
});
console.log("end");