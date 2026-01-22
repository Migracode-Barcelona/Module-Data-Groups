function sum(elements) {
  if (!Array.isArray(elements)) {
    return 0;
  }

  let total = 0;

  for (const value of elements) {
    if (typeof value === "number" && Number.isFinite(value)) {
      total += value;
    }
  }

  return total;
}

module.exports = sum;

