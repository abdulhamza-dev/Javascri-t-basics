function greet(user) {
console.log("hi")
console.log(user.name)
console.log("your age is")
console.log(user.age)
console.log("your gender is:")
console.log(user.gender)
}
 
let user = {
name: "raman",
age: 68,
gender: "male"
}

greet(user);