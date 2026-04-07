let person: [string, number] = ["Jahan",500];
let user: [string, number, boolean]
    user =["Jahan", 100, false];


console.log(person[0]);
console.log(user[1]);


let data:[string, number, boolean][] = [ ["Jahan", 120, true], ["Tanvir", 150, false] ];

console.log(data[0][1]);
console.log(data[1][0]);
data.push(["Amrin", 15, false]);
console.log(data);


user.push("Ravi", 200);
console.log(user);