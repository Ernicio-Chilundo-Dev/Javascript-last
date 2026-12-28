// condition

if (1 + 1 === 2) {
    console.log("It's true");
}

console.log("\n");

let thenumber = Number(prompt("Pick a number"));

if (Number.isNaN(thenumber)) {
    console.log("Your number is the square root of " + thenumber * thenumber);
}else{
    console.log("Hey. Why didn't you give me de number?");
}

console.log("\n");

let num = Number(prompt("Pick a number"));

if(num < 10)
{
    console.log("small");
}else if(num < 100)
{
    console.log("medium");
}else{
    console.log("large");
}