import {Gameboard} from "./gameboard.js";
import {Player} from "./player.js";
import { Ship } from "./ship.js";
import "./reset.css";
import "./styles.css";
let references={
    board1: document.querySelector("#box1"),
    board2: document.querySelector("#box2"),
}
class UI{
    constructor(){
        this.player1 = new Player;
        this.player2= new Player;
    }
    showBoard(board,player){
        for (let i = 0; i < 10; i++) {
            const num1 = i;
            for (let j = 0; j < 10; j++) {
                let cell =document.createElement("div");
               // cell.setAttribute("data-id", crypto.randomUUID());
                cell.setAttribute("coordinates", [i,j]);
                if(JSON.stringify(player.gameboard.hitsGameboard).includes(JSON.stringify([i,j]))){
                    cell.setAttribute("lobster","ysellow");
                }
                else if(JSON.stringify(player.gameboard.missedShots).includes(JSON.stringify([i,j]))){
                    cell.setAttribute("miss","yellsow");
                }
                else if(JSON.stringify(player.gameboard.ships).includes(JSON.stringify([i,j]))){
                    cell.setAttribute("ship","yellow");
                }

                /*cell.addEventListener("click",()=>{
                    this.hitBoard(player,cell,[i,j]);
                })*/
                board.appendChild(cell);
            }
        }
    }
    hitBoard(player,reference,coordinate){
        player.gameboard.receiveAttack(coordinate);
        /*
        if(player.gameboard.receiveAttack(coordinate)){
             reference.setAttribute("lobster","fasf")
        }else{
            reference.setAttribute("miss","fasf")
        }
        */
    }
    register(board){
         board.addEventListener("click",(e)=>{
            console.log(e.target.getAttribute("coordinates"));
    })
    }
   
}
let bob=new UI;
bob.player1.gameboard.place([0,0],[0,3]);
bob.player1.gameboard.place([1,1],[3,1]);
bob.player2.gameboard.place([5,3],[5,6]);
bob.showBoard(references.board1, bob.player1);
bob.showBoard(references.board2, bob.player2);
bob.register(references.board1);
