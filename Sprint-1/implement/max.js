function findMax(elements) {
  if (!Array.isArray(elements)) {
    return -Infinity;
  }

  let max = -Infinity;

  for (const value of elements) {
    if (typeof value === "number" && Number.isFinite(value)) {
      if (value > max) {
        max = value;
      }
    }
  }

  return max;
}

module.exports = findMax;

