
//TypeScript is statically typed language
let firstName: string;
firstName = "Jahan";

let sum: number; //type annotation
sum = 10 + 20; //type annotation

let x:number =10, y:number = 20;

let isActive: boolean; //type annotation
isActive = true;

let total = 100; //inference
let isTrue = false; //inference

let anyType: any;
anyType = 10;
anyType = "StringText";
anyType = true;

let city: null;
let country: undefined;
/*
function addtion(): number{
    let sum = 10 + 20;
    console.log(sum);
    return sum;
}

function anyTypeMethod(): any{
    let num1:number;
    num1 = 10;
    let name: string;
    name = "test";
    return name;

}

function multipply(a, b){
    return a*b; 
}

multipply(10,25);


function add(a:number, b:number): number{
    return a+b;
}
    */


let myString: string
let myNum: number
let myBool:boolean
let myAny: any
let strArray: string[]
let numArray: number[]
let boolArray: Array<boolean>

let strNumTuple:[string, number]
let myVoid: void = undefined;
let myNull: null = null;
let myUndefined = undefined

myAny = 40
strArray = ['Hello','World']
numArray=[1,2,3]
boolArray = [false,true,true]

strNumTuple = ['test1', 40]

console.log(strArray);
