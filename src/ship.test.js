import { Ship } from "./ship.js";

test("ship coordinates work", () => {
  let testObj = new Ship([0, 0], [0, 3]);
  expect(testObj.coordinates).toEqual([
    [0, 0],
    [0, 1],
    [0, 2],
    [0, 3],
  ]);
});
