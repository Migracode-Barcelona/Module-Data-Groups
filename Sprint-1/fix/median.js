// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // Return null if input is not an array
  if (!Array.isArray(list)) {
    return null;
  }

  // Filter only finite numbers
  const numbers = list.filter(
    (value) => typeof value === "number" && Number.isFinite(value)
  );

  // Return null if no valid numbers
  if (numbers.length === 0) {
    return null;
  }

  // Sort without mutating the original array
  const sorted = numbers.slice().sort((a, b) => a - b);

  const middleIndex = Math.floor(sorted.length / 2);

  // Odd length → middle value
  if (sorted.length % 2 !== 0) {
    return sorted[middleIndex];
  }

  // Even length → average of two middle values
  return (sorted[middleIndex - 1] + sorted[middleIndex]) / 2;
}

module.exports = calculateMedian;
