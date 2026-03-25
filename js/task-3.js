function filterArray(numbers, value) {

  const filtered = [];
  for (let idx = 0; idx < numbers.length; idx++) {
    if (numbers[idx] > value) {
      filtered.push(numbers[idx]);
    }
  }
  return filtered;
/* alternative solution
  return numbers.filter(number => (number > value) ? number : null);
*/  
}

console.log(filterArray([1, 2, 3, 4, 5], 3)); // [4, 5]
console.log(filterArray([1, 2, 3, 4, 5], 4)); // [5]
console.log(filterArray([1, 2, 3, 4, 5], 5)); // []
console.log(filterArray([12, 24, 8, 41, 76], 38)); // [41, 76]
console.log(filterArray([12, 24, 8, 41, 76], 20)); // [24, 41, 76]
