let r1 = document.querySelector("#r1");
let p1 = document.querySelector("#p1");
let s1 = document.querySelector("#s1");
let r2 = document.querySelector("#r2");
let s2 = document.querySelector("#s2");
let p2 = document.querySelector("#p2");
let win = document.querySelector(".win");

let array = [r2, p2, s2];

let a = Math.floor(Math.random() * 3);
// console.log(a);
array[a].style.display="block";

let b=-1;
r1.addEventListener("click", function(){
    b = 0;
    console.log("rock");
});
p1.addEventListener("click", function(){
    b=1;
    console.log("paper");
})
s1.addEventListener("click", function(){
    b=2;
    console.log("siccsors");
})
if (a === b){
    win.innerHTML="there was a tie";
} else if (b===0){
    if (a === 1){
        win.innerHTML="Computer Won (you suck)";
    } else {
        win.innerHTML="You Won! Play Again?";
    }
} else if (b===1){
    if (a === 0){
        win.innerHTML="You Won! Play Again?";
    } else {
        win.innerHTML="Computer Won (you suck)";
    }
} else if (b===2){ 
    if (a===0){
        win.innerHTML="You Won! Play Again?";
    } else {
        win.innerHTML="Computer Won (you suck)";
    }

}  