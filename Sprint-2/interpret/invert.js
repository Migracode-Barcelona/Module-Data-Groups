// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj.key = value;
  }

  return invertedObj;
}

// a) What is the current return value when invert is called with { a : 1 }
//{ key: 1 }


// b) What is the current return value when invert is called with { a: 1, b: 2 }
//loop runs twice and overwrites the first one
//{ key: 2 }


// c) What is the target return value when invert is called with {a : 1, b: 2}
//{ "1": "a", "2": "b"

// c) What does Object.entries return? Why is it needed in this program?
// ["a", 1], ["b", 2]
//Objects are not directly iterable with for...of.
//Object.entries converts the object into an iterable structure so you can loop through key–value pairs.



// d) Explain why the current return value is different from the target output
//key is treated as a literal string
//Does not use the variable key
//Does not swap keys and values


// e) Fix the implementation of invert (and write tests to prove it's fixed!)

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;

