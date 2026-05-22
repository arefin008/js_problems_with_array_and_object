const users = [{ name: "Rahim" }, { name: "Karim" }];

const addNewPropertyToObject = users.map((user) => {
  return { ...user, age: 30 };
});

console.log(addNewPropertyToObject);
