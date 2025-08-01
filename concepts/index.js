const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Perfect for asynchronous cases and suquential excution. 
for (const num of array) {
    if(num / 0 === Infinity) {
     const result = num ;
    //  console.log(result)
    }
}
// also perfect for asynchronous cases but excutes in parallel - not perfect if you have rate limits
await Promise.all(array.map((num) => {
    // console.log("Promise:", num)
}))

// not perfect for async logic , doesn't await inside.
 array.forEach(num => {
    // console.log("forEach", num)
 });


 const Name = 'john doe';

 const result = Name.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
//  console.log(result ,"result");


  let code = "12345678"
  let arr =  [1,2,3,4,5,6,7,8]
  code = code.slice(0,6);

  console.log(code.split("-"), arr.slice(0,6), code.length, arr.length);


