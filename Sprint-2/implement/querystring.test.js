const parseQueryString = require("./querystring.js");

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    equation: "x=y+1",
  });
});

test("parses multiple parameters", () => {
  expect(parseQueryString("a=1&b=2")).toEqual({
    a: "1",
    b: "2",
  });
});

test("handles empty query string", () => {
  expect(parseQueryString("")).toEqual({});
});

test("handles value being empty", () => {
  expect(parseQueryString("a=")).toEqual({
    a: "",
  });
});

test("ignores invalid key-value pairs", () => {
  expect(parseQueryString("a=1&invalid&b=2")).toEqual({
    a: "1",
    b: "2",
  });
});

test("handles multiple '=' in value", () => {
  expect(parseQueryString("math=1+2=3=4")).toEqual({
    math: "1+2=3=4",
  });
});
