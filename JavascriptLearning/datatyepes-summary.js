//two types of datatype
//1 Primitive Data Tpes:String,Number,Boolean,null,undefined,symbol(unique)
//BigInt
const score = 100
const scor1 = 100.3
const isBolleans = true
const outTemp = null
const val = undefined
const id = Symbol(124)
const anOtherId = Symbol(124)
console.log(id === anOtherId)
const bigNumber = 123445667885432234555567n

//Reference Type(Non Primitive):Array,Objects,Function
//Javascript is Dynamically typed language

const heroes = ["shaktiman", "nagarajun", "mukesh"]

const obj = {
    name: "mukesh",
    age: 22
}

const myFunction = function () {
    console.log("Hello World")
}

console.log(typeof (myFunction))
console.log(typeof outTemp)