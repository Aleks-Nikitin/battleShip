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
    hitBoard(player,board,coordinate){
        player.gameboard.receiveAttack(coordinate);
        this.clear(board);
        this.showBoard(board,player);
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
            let temp=[]
            let coord=e.target.getAttribute("coordinates");
           temp.push(+coord.at(0))
           temp.push(+coord.at(2))
            console.log(temp);
            this.hitBoard(this.player1,board,temp)
    })
    }
    clear(board){
        console.log("clear")
       board.innerHTML = '';
    }
   
}
let bob=new UI;
bob.player1.gameboard.place([0,0],[0,3]);
bob.player1.gameboard.place([1,1],[3,1]);
bob.player2.gameboard.place([5,3],[5,6]);
bob.showBoard(references.board1, bob.player1);
bob.showBoard(references.board2, bob.player2);
bob.hitBoard(bob.player1,references.board1,[0,0]);
bob.register(references.board1);
