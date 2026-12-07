function contains(student, batch) {
    if (typeof student !== "object"){
        return false;
    }
   return Object.hasOwn(student, batch );
   
}

console.log(contains({name: "Jona", age: 34}, "age")); 
console.log(contains({name: "Jona", age: 34}, "B1"));

contains({name: "Jona", age: 34}, "B1");

module.exports = contains;

