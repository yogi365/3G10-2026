// const arr = [12,15,16,17];
// function customMap(arr,cb){
//     const newArray = [];
//     for(const n of arr){
//         newArray.push(cb(n))
//     }

//     return newArray;
// }


// customMap(arr,n=>n*n);
// customMap(arr,n=>n*n*n);
// customMap(arr,n=>n/n);
// customMap(arr,n=>n*n*n*n);


// const filteredArrayy = arr.filter((ele)=>ele%2==0); // [12,16]
// const ele = arr.find((ele)=>ele%2==0);// 12

// const sum = arr.reduce((acc,cur)=>acc+cur,10);

// const arr = [12,1,101,25,205]

// const sortedArray = arr.sort((a,b)=>a-b);
// console.log(sortedArray);

var obj = {
    name:"abc",
    age:12,
    marks=[23,24,26],
    add:{
        city:"delhi",
        pincode:123456
    },
    greeting:function(){
        console.log("Hello!");
    }
}

console.log(obj.name);
console.log(obj["name"]);
obj.name="Xyz";
console.log(obj.marks[1]);
console.log(obj.add.pincode);
// console.log(obj.greeting())
obj.greeting();
