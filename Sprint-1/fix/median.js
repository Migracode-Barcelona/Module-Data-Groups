// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  //puts number from smallest to biggest 

  list.sort((a,b) => a - b);
  const middleIndex = Math.floor(list.length / 2);
// check whether the list has even numbers

  if (list.length % 2 === 0) {
    //takes 2 middle numbers add them and devide them by 2

    const median = (list[middleIndex - 1] + list[middleIndex]) / 2;
    return median;  
  } else {
    //takes the one number then give it back
    
    const median = list[middleIndex];
    return median;
    
  }

  const median = list.splice(middleIndex, 1)[0];
  return median;
}

module.exports = calculateMedian;
