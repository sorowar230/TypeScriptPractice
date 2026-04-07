let names: string[] = ["jahan","tom","tanvir"];
console.log(names[0]);

//using generics:

let empNames: Array<string> = ["jahan","tom","tanvir"];
let empID: Array<number> = [1,4,6];

let empInfo: Array<any> = ["Jahan", 10, false, null];
empInfo.push("Tanvir");
empInfo.push(1000);

//multi type array
let values: (string | number)[] = ["tom", 100, "Jahan", 300.50, 100];
let val:Array<string | boolean> = ["tom", true];

let users: Array<string>;
users = ["jahan", "Tanvir"];

let employlees: Array<string> = ["jahan","tom","tanvir"];
//loop
for(let i=0; i<employlees.length; i++){
    console.log("Employee Names::"+ employlees[i]);
}

for(let e in employlees){
    console.log(employlees[e]);
}