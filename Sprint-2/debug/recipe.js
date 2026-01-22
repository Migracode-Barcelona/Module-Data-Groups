// Predict and explain first...
//bruschetta serves 2
//recipe is an object
//An object converted into string. it never loops through the ingredients array
//So each ingredient is not printed on a new line


// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}`);
console.log("ingredients:");

for (const ingredient of recipe.ingredients) {
  console.log(ingredient);
}

