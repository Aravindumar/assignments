//1.object == > Object data type represents a collection of key-value pairs within the curly braces.
let person = {
name: "Aravind",
empId:1005,
visaStatus: true,
address: {
city :"Chennai",
state:"TN",
zip:600063
}

}

person.salary = 100000;

//print the data
console.log(person.name);
console.log(person.address.city);

console.log(person["name"]);
console.log(person.address["city"]);
console.log(person["address"]["city"]);
console.log(person);