function factorial(n)
{
    if(n == 0)
    {
        return 1;
    }else{
        return factorial(n - 1) * n;
    }
}

console.log(factorial(8));

console.log("\n");

// unary operators 
console.log(typeof 8);
console.log(typeof "Ernicio");
console.timeLog(-(10 - 8));

console.log("\n");

// comparison operators
console.log( 3 > 2);
console.log( 3 < 2);
console.log( "Ernicio" === "Euler");