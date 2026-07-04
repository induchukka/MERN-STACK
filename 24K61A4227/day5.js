console.log("Indu")
// console.log(Indu)
console.log(16)
console.log(true)
const a = 10;
console.log(a)
{
    const b = 20;
    console.log(b);
}
//console.log(b)
{
    var c = 30;
    console.log(c)
}
console.log(c)
let d = 40;
console.log(d)

d="INDU"
console.log(d)

d =5.7
console.log(d)

d = true
console.log(d)

var e = 40;
console.log(e)

e = "INDU"
console.log(e)

e =5.7
console.log(e)

e = false
console.log(e)

let i = 0;
do {
    console.log(i);
    i++;
}while(i<=5)

    let j = 5;
    do {
        console.log(j);
        j++;
    }while(j<5)
        console.log("==========ARRAY===========")

        let arr = [10, "Indu", true, 45.50,50];
        console.log(arr);

        for(let x of arr) {
            console.log(x);
        }
        
        console.log("======OBJECT======")

        let obj = {
            "Key":"Value",
            "Name":"Indu",
            "Age":16,
            "City":"Pune"
       }
       for(let x in obj){
        console.log(x);
        console.log(x + ":"+obj[x]);
       }

        
