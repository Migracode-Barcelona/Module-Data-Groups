/* Sum the numbers in an array

In this kata, you will need to implement a function that sums the numerical elements of an array

E.g. sum([10, 20, 30]), target output: 60
E.g. sum(['hey', 10, 'hi', 60, 10]), target output: 80 (ignore any non-numerical elements)
*/

const sum = require("./sum.js");

describe("sum", () => {
  test("given an empty array, returns 0", () => {
    expect(sum([])).toBe(0);
  });

  test("given an array with one number, returns that number", () => {
    expect(sum([5])).toBe(5);
  });

  test("given an array with negative numbers, returns correct sum", () => {
    expect(sum([10, -5, -5])).toBe(0);
  });

  test("given an array with decimal numbers, returns correct sum", () => {
    expect(sum([1.5, 2.25, 0.25])).toBe(4);
  });

  test("ignores non-numeric values", () => {
    expect(sum(["hey", 10, "hi", 60, 10])).toBe(80);
  });

  test("given an array with only non-number values, returns 0", () => {
    expect(sum(["a", null, undefined, {}])).toBe(0);
  });
});
