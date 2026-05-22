const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Rahim" },
  { id: 3, name: "Karim" },
];

const findUserById = (users, id) => {
  return users.find((user) => user.id === id);
};

console.log(findUserById(users, 2));
