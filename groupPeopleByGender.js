const people = [
  { name: "Rahim", gender: "male" },
  { name: "Sara", gender: "female" },
  { name: "Karim", gender: "male" },
];

const groupPeopleByGender = (people) => {
  return people.reduce((group, person) => {
    if (!group[person.gender]) {
      group[person.gender] = [];
    }
    group[person.gender].push(person);
    return group;
  }, {});
};

console.log(groupPeopleByGender(people));
