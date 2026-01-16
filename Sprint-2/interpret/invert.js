// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// Current return value for { a : 1 } { key: "a" }
// b) What is the current return value when invert is called with { a: 1, b: 2 }
// Current return value for { a: 1, b: 2 } { key: "b" } (The second iteration overwrites the first).
// c) What is the target return value when invert is called with {a : 1, b: 2}
// Target return value for { a: 1, b: 2 } { "1": "a", "2": "b" }
// c) What does Object.entries return? Why is it needed in this program?
// t returns an array of [key, value] pairs (e.g., [["a", 1]]). It is needed to easily iterate over both keys and values using a for...of loop.
// d) Explain why the current return value is different from the target output
// The code uses dot notation (.key), which creates a literal property named "key". To use the content of a variable as a property name, you must use bracket notation ([value]).
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
test("inverts a simple object", () => {
  expect(invert({ x: 10, y: 20 })).toEqual({ 10: "x", 20: "y" });
});

test("inverts an object with multiple properties", () => {
  expect(invert({ a: 1, b: 2, c: 3 })).toEqual({ 1: "a", 2: "b", 3: "c" });
});

test("returns empty object when passed empty object", () => {
  expect(invert({})).toEqual({});
});
