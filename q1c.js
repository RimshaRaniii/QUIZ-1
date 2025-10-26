const sumEvenNumbers = (numbers) => {
  return numbers
    .filter(num => num % 2 === 0) 
    .reduce((sum, num) => sum + num, 0);  
};

// Example usage
const numbers = [1, 2, 3, 4, 5, 6];
console.log(sumEvenNumbers(numbers)); // Output: 12
