function factorial(n) {
  try {
    // Check for invalid input
    if (typeof n !== "number") {
      throw new Error("Input must be a number");
    }

    if (n < 0) {
      throw new Error("Factorial is not defined for negative numbers");
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
      result *= i;
    }

    return result;

  } catch (error) {
    console.log("Error:", error.message);
  }
}

// Test cases
console.log(factorial(5));    // valid
console.log(factorial(-3));   // invalid
console.log(factorial("a"));  // invalid