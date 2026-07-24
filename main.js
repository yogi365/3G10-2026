// functionName();

// function functionName(){
//     console.log("function is doing its task");
// }

// var someFunction=functionName;
// console.log(someFunction);
// someFunction();
// fun();
// console.log(fun)
// let fun = function(){
//     console.log("function is doing its task");
// }

// console.log(fun);
// fun();
// functionName();

// const a = ()=> 2*2

function arithmeticOperations(a,b,cb){
    return cb(a,b)
}

function sum(a,b){
    return a+b;
}

function diff(a,b){
    return a-b;
}

var mul = (a,b)=>a*b;

// console.log(arithmeticOperations(8,2,sum));
// let result = arithmeticOperations(4,5,(a,b)=>a*b)
// let result = arithmeticOperations(4,5,mul)
// console.log(result);


// function multipy(a,b){
//     return a*b;
// }

// var multipy = function(a,b){
//     return a*b;
// }

// var multipy = (a,b)=> a*b;


// arithmeticOperations(8,2,(a,b)=> a*b);

// arithmeticOperations(4,8,function(a,b){
//     return a/b;
// })


(
    function(){
        console.log("funciton doing some task")
    }
)();
