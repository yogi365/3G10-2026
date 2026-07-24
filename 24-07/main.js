


const newPromise = new Promise(executorFunction);

function executorFunction(resolve, reject) {

    setTimeout(() => {
        const products = [
            { id: 1, name: "Laptop", price: 50000 },
            { id: 2, name: "Mobile", price: 25000 },
            { id: 3, name: "Headphones", price: 3000 }
        ];

        var product = products.find(p => p.id == 5);

        if (product!=null) {
            resolve(product);
        }
        else {
            reject("Not found");
        }
    }, 2000)
}

// console.log(newPromise)

// function handlingResolve(msg){
//     console.log("resolve",msg)
// }
// function handlingReject(err){
//     console.log(err);
// }

newPromise
    .then((msg)=>console.log(msg))
    .catch((err)=>console.error(err))