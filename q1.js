const cart = [
  { name: "Apple", price: 120, quantity: 2 },
  { name: "Banana", price: 60, quantity: 5 },
  { name: "Mango", price: 150, quantity: 3 }
];

const calculateTotal = (cart) => 
  cart.reduce((total, item) => total + item.price * item.quantity, 0);

console.log(calculateTotal(cart)); // Output: 870
