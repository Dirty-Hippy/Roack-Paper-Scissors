let r1 = document.querySelector("#r1");
let p1 = document.querySelector("#p1");
let s1 = document.querySelector("#s1");
let r2 = document.querySelector("#r2");
let s2 = document.querySelector("#s2");
let p2 = document.querySelector("#p2");
let win = document.querySelector(".win");

let array = [r2, p2, s2];

let a = Math.floor(Math.random() * 3);
console.log(a);

let b;
r1.addEventListener("click", function(){
    b = 0;
    array[a].style.display="block";
    console.log("rock");
    console.log(b);
    if (a === 1){
        console.log("lost");
        win.innerHTML="Computer Won (you suck)";
    } else if (a===2) {
        win.innerHTML="You Won! Play Again?";
        console.log("won");
    } else{
        win.innerHTML="tie"
    }
});
p1.addEventListener("click", function(){
    b=1;
    array[a].style.display="block";
    console.log("paper");
    console.log(b);
    if (a === 0){
        win.innerHTML="You Won! Play Again?";
        console.log("won");
    } else if (a===2){
        console.log("lost");
        win.innerHTML="Computer Won (you suck)";
    } else {
        win.innerHTML="tie";
    }
});
s1.addEventListener("click", function(){
    b=2;
    array[a].style.display="block";
    console.log("siccsors");
    console.log(b);
    if (a===0){
        win.innerHTML="Computer Won (you suck)";
        console.log("won");
    } else if (a===1) {
        console.log("lost");
        win.innerHTML="You Won! Play Again?";
    } else {
        win.innerHTML="tie";
    }
});
console.log(b);
// if (a === b){
//     console.log("tie");
//     win.innerHTML="there was a tie";
// } else if (b===0){
//     if (a === 1){
//         console.log("lost");
//         win.innerHTML="Computer Won (you suck)";
//     } else {
//         win.innerHTML="You Won! Play Again?";
//         console.log("won");
//     }
// } else if (b===1){
//     if (a === 0){
//         win.innerHTML="You Won! Play Again?";
//         console.log("won");
//     } else {
//         console.log("lost");
//         win.innerHTML="Computer Won (you suck)";
//     }
// } else if (b===2){ 
//     if (a===0){
//         win.innerHTML="You Won! Play Again?";
//         console.log("won");
//     } else {
//         console.log("lost");
//         win.innerHTML="Computer Won (you suck)";
//     }

// }  