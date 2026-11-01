import { cleanInput } from "../src/repl.ts";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  ",
    expected: [],
  },
  {
    input: "  hello  ",
    expected: ["hello"],
  },
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "  HellO  World  ",
    expected: ["hello", "world"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toHaveLength(expected.length);
    for (const idx in expected) {
      expect(actual[idx]).toBe(expected[idx]);
    }
  });
});
