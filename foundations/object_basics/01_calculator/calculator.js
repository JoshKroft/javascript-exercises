const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
  return a - b;
};

const sum = function(arr) {
  const sum = arr.reduce((total, sum) => sum + total, 0)
  return sum;
};

const multiply = function(arr) {
  const multiply = arr.reduce((total, product) => total * product, 1)
  return multiply;
};

const power = function(a, b) {
	return a ** b
};

const factorial = function(num) {
	if (num === 0 || num === 1) {
    return 1;
  }
  return num * factorial(num - 1)
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
