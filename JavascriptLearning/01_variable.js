const accountId = 145566  //const value cant be changed
let email = "mukeshsingh2212000@gmail.com" //
var password = "12345"
accountCity = "jaipur"
let state; /*if we dont assign value then value will be undefined*/
/*
prefer not to use var because of issue in block scope and functional scope
*/
// accountId = 567  cannot be changed
console.log(accountId)
console.log(password);
console.table([accountId, password, accountCity])

