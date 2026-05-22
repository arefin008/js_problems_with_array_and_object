const products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 15000 },
  { name: "Mouse", price: 1000 },
];

const filterExpensiveProducts = (products) => {
  return products.filter((product) => product.price > 10000);
};

console.log(filterExpensiveProducts(products));
