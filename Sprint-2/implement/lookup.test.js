const createLookup = require("./lookup.js");

describe("createLookup", () => {
  test("creates a country currency code lookup for multiple codes", () => {
    const input = [
      ["US", "USD"],
      ["CA", "CAD"],
    ];

    const output = createLookup(input);

    expect(output).toEqual({
      US: "USD",
      CA: "CAD",
    });
  });

  test("returns an empty object for an empty array", () => {
    expect(createLookup([])).toEqual({});
  });

  test("handles a single country-currency pair", () => {
    expect(createLookup([["GB", "GBP"]])).toEqual({
      GB: "GBP",
    });
  });

  test("ignores invalid pairs", () => {
    const input = [
      ["US", "USD"],
      ["CA"],            // invalid
      ["FR", "EUR"],
      "not a pair",      // invalid
      ["DE", "EUR"],
    ];

    expect(createLookup(input)).toEqual({
      US: "USD",
      FR: "EUR",
      DE: "EUR",
    });
  });

  test("returns empty object for invalid input", () => {
    expect(createLookup(null)).toEqual({});
    expect(createLookup(undefined)).toEqual({});
    expect(createLookup("not an array")).toEqual({});
  });
});
