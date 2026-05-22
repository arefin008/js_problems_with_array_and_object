const tasks = [
  { title: "HTML", completed: true },
  { title: "CSS", completed: false },
  { title: "JavaScript", completed: true },
];

const countCompletedTask = (tasks) => {
  return tasks.filter((task) => task.completed).length;
};

console.log(countCompletedTask(tasks));
