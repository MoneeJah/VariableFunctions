function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed) {
    return "Eligible";
  } else if (age > 18 && !isEmployed) {
    return "Conditionally eligible";
  } else {
    return "Not eligible";
  }
} console.log(checkEligibility(25, true));

function calculateTotalCost(price, quantity, taxRate, discount) {
  // Validate required inputs
  if (
    typeof price !== "number" || isNaN(price) ||
    typeof quantity !== "number" || isNaN(quantity) ||
    typeof taxRate !== "number" || isNaN(taxRate)
  ) {
    return "Invalid input.";
  }

  // Validate discount if provided
  if (discount !== undefined && (typeof discount !== "number" || isNaN(discount))) {
    return "Invalid input.";
  }

  // Base cost
  let total = price * quantity;

  // Apply discount if provided
  if (discount !== undefined) {
    total -= discount;
  }

  // Apply tax
  total = total * (1 + taxRate);

  return total;
} console.log(calculateTotalCost(10, 2, 0.07));       // no discount
console.log(calculateTotalCost(10, 2, 0.07, 5));    // with discount