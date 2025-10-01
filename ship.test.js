import {  Ship} from "./ship.js";

test('ship takes hits',()=>{
   let testObj = new Ship(4,0);
    testObj.hit()
    expect(testObj.hits).toBe(1);
});
test('ship is Sunk/not Sunk',()=>{
   let testObj = new Ship(3,0);
    testObj.hit()
    testObj.hit()
    testObj.hit()
    expect(testObj.hits).toBe(testObj.length); 
    expect(testObj.isSunk()).toBeTruthy()
});

