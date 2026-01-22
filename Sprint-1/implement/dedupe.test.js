const dedupe = require("./dedupe.js");

describe("dedupe", () => {
  test("given an empty array, it returns an empty array", () => {
    expect(dedupe([])).toEqual([]);
  });

  test("given an array with no duplicates, it returns a copy of the array", () => {
    const input = [1, 2, 3];
    const result = dedupe(input);

    expect(result).toEqual([1, 2, 3]);
    expect(result).not.toBe(input); // ensures it's a copy
  });

  test("removes duplicate strings, preserving first occurrence", () => {
    expect(dedupe(["a", "a", "a", "b", "b", "c"])).toEqual(["a", "b", "c"]);
  });

  test("removes duplicate numbers, preserving first occurrence", () => {
    expect(dedupe([5, 1, 1, 2, 3, 2, 5, 8])).toEqual([5, 1, 2, 3, 8]);
  });

  test("works with mixed numbers and strings", () => {
    expect(dedupe([1, "1", 1, "1"])).toEqual([1, "1"]);
  });

  test("does not modify the original array", () => {
    const input = [1, 2, 1];
    dedupe(input);
    expect(input).toEqual([1, 2, 1]);
  });
});
