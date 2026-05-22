const users = [
  { name: "Rahim", age: 30 },
  { name: "Karim", age: 22 },
  { name: "Jashim", age: 25 },
];

users.sort((a, b) => a.age - b.age);
console.log(users);

// users.sort((a, b) => b.age - a.age);
// console.log(users);
