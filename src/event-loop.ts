/*console.log("1");

console.log("2");

console.log("3");
*/

/*console.log("Início");

setTimeout(() => {

    console.log("Executou o setTimeout");

}, 3000);

console.log("Fim");*/

/*console.log("1");

setTimeout(() => {
    console.log("2 - setTimeout");
}, 0);

Promise.resolve().then(() => {
    console.log("3 - Promise");
});

console.log("4");*/

console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

Promise.resolve().then(() => {
    console.log("3");

    Promise.resolve().then(() => {
        console.log("4");
    });

});

console.log("5");