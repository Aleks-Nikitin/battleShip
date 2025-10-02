import { execPath } from "process";
import {Gameboard} from "./gameboard.js";

test("Gameboard recieves missed attacks",()=>{
    let bob = new Gameboard;
    bob.place([4,4],[4,6]);
    bob.receiveAttack([0,0])
    expect(bob.missedShots).toEqual([[0,0]]);
})
test("Gameboard recieves attacks on ships ",()=>{
    let bob = new Gameboard;
    bob.place([0,1],[0,4]);
    bob.receiveAttack([0,2])
    console.log(bob.missedShots);
    expect(bob.hitsGameboard).toEqual([[0,2]]);
    expect(bob.missedShots).toEqual([]);
})
test("Gameboard reports state of itself ",()=>{
    let bob = new Gameboard;
    bob.place([0,1],[0,4]);
     bob.place([1,1],[1,1]);
     bob.receiveAttack([0,1])
    bob.receiveAttack([0,2])
     bob.receiveAttack([0,3])
    bob.receiveAttack([0,4])
    bob.isDefeated();
    expect(bob.defeat).toBeFalsy();
    bob.receiveAttack([1,1])
    bob.isDefeated();
    expect(bob.defeat).toBeTruthy();
})
/*test("gameboard report",()=>{
    expect((new Gameboard).getState()).toBe("ongoing")
})
    */ 