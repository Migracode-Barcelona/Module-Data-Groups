const tally = require("./tally.js");

describe("tally", () => {
  test("tally on an empty array returns an empty object", () => {
    expect(tally([])).toEqual({});
  });

  test("counts a single item", () => {
    expect(tally(["a"])).toEqual({ a: 1 });
  });

  test("counts duplicate items", () => {
    expect(tally(["a", "a", "a"])).toEqual({ a: 3 });
  });

  test("counts multiple unique items", () => {
    expect(tally(["a", "a", "b", "c"])).toEqual({
      a: 2,
      b: 1,
      c: 1,
    });
  });

  test("works with numbers as items", () => {
    expect(tally([1, 2, 2, 3, 1])).toEqual({
      1: 2,
      2: 2,
      3: 1,
    });
  });

  test("throws an error for invalid input", () => {
    expect(() => tally("not an array")).toThrow();
    expect(() => tally(null)).toThrow();
    expect(() => tally(undefined)).toThrow();
  });
});
