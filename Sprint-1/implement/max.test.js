/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]), target output: 60 (sum ignores any non-numerical elements)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

describe("findMax", () => {
  test("given an empty array, returns -Infinity", () => {
    expect(findMax([])).toBe(-Infinity);
  });

  test("given an array with one number, returns that number", () => {
    expect(findMax([10])).toBe(10);
  });

  test("given positive and negative numbers, returns the largest", () => {
    expect(findMax([-10, 5, 3, 20, -2])).toBe(20);
  });

  test("given only negative numbers, returns the closest to zero", () => {
    expect(findMax([-10, -5, -20])).toBe(-5);
  });

  test("given decimal numbers, returns the largest decimal", () => {
    expect(findMax([1.5, 2.75, 2.5])).toBe(2.75);
  });

  test("ignores non-numeric values", () => {
    expect(findMax(["hey", 10, "hi", 60, 10])).toBe(60);
  });

  test("returns -Infinity when array has only non-numeric values", () => {
    expect(findMax(["a", null, undefined, {}])).toBe(-Infinity);
  });
});
