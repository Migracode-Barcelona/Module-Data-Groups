// median.test.js

// Someone has implemented calculateMedian but it isn't
// passing all the tests...
// Fix the implementation of calculateMedian so it passes all tests

const calculateMedian = require("./median.js");

describe("calculateMedian", () => {
  test("returns null when list is empty", () => {
    expect(calculateMedian([])).toBeNull();
  });

  test("returns null when list has no numbers", () => {
    expect(calculateMedian(["a", "b", true, null])).toBeNull();
  });

  test("returns the median for an odd number of values", () => {
    expect(calculateMedian([3, 1, 2])).toBe(2);
  });

  test("returns the median for an even number of values", () => {
    expect(calculateMedian([4, 1, 2, 3])).toBe(2.5);
  });

  test("ignores non-numeric values and calculates median", () => {
    expect(calculateMedian([1, "a", 3, null, 2])).toBe(2);
  });

  test("works with negative numbers", () => {
    expect(calculateMedian([-5, -1, -3])).toBe(-3);
  });

  test("works when only one number exists", () => {
    expect(calculateMedian([10])).toBe(10);
  });

  test("returns null when numbers are filtered out completely", () => {
    expect(calculateMedian(["x", {}, []])).toBeNull();
  });
});

