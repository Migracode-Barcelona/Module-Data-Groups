// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {

  //add only to print arrays
  if ( !Array.isArray(list) ) {
    return null;
  }

  // this help to sort only numbers 
  //changed the "list" to "numbers" ex. list.length to numbers.lenght
  const numbers = list.filter((item) => typeof item === 'number');

  //if number is [] empty return null 
  if ( numbers.length === 0 ) {
  return null;
}

  //puts number from smallest to biggest 
  numbers.sort((a,b) => a - b);
  const middleIndex = Math.floor(numbers.length / 2);

// check whether the list has even numbers
  if (numbers.length % 2 === 0) {
    //takes 2 middle numbers add them and devide them by 2

    const median = (numbers[middleIndex - 1] + numbers[middleIndex]) / 2;
    return median;  
  } else {
    //takes the one number then give it back
    
    const median = numbers[middleIndex];
    return median;
    
  }

  const median = numbers.splice(middleIndex, 1)[0];
  return median;
}

module.exports = calculateMedian;
