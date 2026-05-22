const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" },
];

const removeDuplicates = (users) => {
  const unique = [];

  for (let item of users) {
    const exists = unique.find((user) => user.id === item.id);

    if (!exists) {
      unique.push(item);
    }
  }

  return unique;
};

console.log(removeDuplicates(users));

// or another way using set
// const removeDuplicates = (users) => {
//   const uniqueIds = new Set();
//   const uniqueUsers = [];

//   for (let user of users) {
//     if (!uniqueIds.has(user.id)) {
//       uniqueIds.add(user.id);
//       uniqueUsers.push(user);
//     }
//   }

//   return uniqueUsers;
// };

// console.log(removeDuplicates(users));
