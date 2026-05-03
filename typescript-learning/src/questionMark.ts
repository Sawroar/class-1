// ?:ternary operator:decision making

const eligibleForMarriage=(age:number)=>{
// if(age>21){
//     console.log("eligible")
    
// }else{
//     console.log("not eligible")
// }
const result = age>=21? "you are elibigle": "you are not eligible"
// console.log(result)
}
eligibleForMarriage(20)
// ??:nulish coalesing operator // works only null and undefined

// const userTheme= undefined
// const selectedTheme = userTheme?? "Dark Theme"
// console.log(selectedTheme)
const userTheme= null
const selectedTheme = userTheme?? "Dark Theme"
console.log(selectedTheme)
// ?. optional chaining