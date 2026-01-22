// Predict and explain first...
// There will be a typeError
//author is not iterable

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem
//for...of only works with iterable values (like arrays, strings, maps).
//author is a plain object, and objects are not iterable

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value of Object.values(author)) {
  console.log(value);

}
