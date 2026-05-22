const products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
  { name: "Mouse", price: 1000 },
];

function totalPrice(products) {
  return products.reduce((total, product) => {
    return total + product.price;
  }, 0);
}

console.log(totalPrice(products));
