const students = [
  { name: "A", marks: 80 },
  { name: "B", marks: 95 },
  { name: "C", marks: 88 }
];

const findHighestScoringStudent = students.reduce((highest, student) =>{
 return student.marks > highest.marks ? student : highest;
}, { marks: 0 });

console.log(findHighestScoringStudent);