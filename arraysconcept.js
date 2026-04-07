var names = ["jahan", "tom", "tanvir"];
console.log(names[0]);
//using generics:
var empNames = ["jahan", "tom", "tanvir"];
var empID = [1, 4, 6];
var empInfo = ["Jahan", 10, false, null];
//multi type array
var values = ["tom", 100, "Jahan", 300.50];
var val = ["tom", true];
var users;
users = ["jahan", "Tanvir"];
var employlees = ["jahan", "tom", "tanvir"];
//loop
for (var i = 0; i < employlees.length; i++) {
    console.log("Employee Names::" + employlees[i]);
}
for (var e in employlees) {
    console.log(employlees[e]);
}
