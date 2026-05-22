const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" },
  { id: 3, name: "Keyboard" },
];

const getAllProductsByName = (products) => {
  return products.map((product) => product.name);
};

console.log(getAllProductsByName(products));

// const getAllProductsByNameWithId = products.map((product) => {
//   return { id: product.id, name: product.name };
// });
// console.log(getAllProductsByNameWithId);

// const getAllProductById = products.map((product) => product.id);
// console.log(getAllProductById);
