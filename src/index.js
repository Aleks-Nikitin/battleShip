import { Player } from "./player.js";
import "./reset.css";
import "./styles.css";
let references = {
  score1: document.querySelector("#score1"),
  score2: document.querySelector("#score2"),
  board1: document.querySelector("#box1"),
  board2: document.querySelector("#box2"),
  resetBtn: document.querySelector("#resetBtn"),
};
class UI {
  constructor() {
    this.num1 = 0;
    this.num2 = 0;
    this.turn1 = true;
    this.turn2 = false;
    this.currentClick = false;
    this.turn = 0;
    this.player1 = new Player();
    this.player2 = new Player();
  }
  showBoard(board, player, boardRef) {
    for (let i = 0; i < 10; i++) {
      const num1 = i;
      for (let j = 0; j < 10; j++) {
        let cell = document.createElement("div");

        cell.setAttribute("coordinates", [i, j]);
        cell.setAttribute("board", boardRef);
        if (
          JSON.stringify(player.gameboard.hitsGameboard).includes(
            JSON.stringify([i, j]),
          )
        ) {
          cell.setAttribute("hitted", "ysellow");
        } else if (
          JSON.stringify(player.gameboard.missedShots).includes(
            JSON.stringify([i, j]),
          )
        ) {
          cell.setAttribute("miss", "yellsow");
        } else if (
          JSON.stringify(player.gameboard.ships).includes(
            JSON.stringify([i, j]),
          )
        ) {
          cell.setAttribute("ship", "yellow");
        }
        board.appendChild(cell);
      }
    }
  }
  resetListener() {
    references.resetBtn.addEventListener("click", () => {
      this.clear(references.board1);
      this.clear(references.board2);
      this.player1 = new Player();
      this.player2 = new Player();
      bob.randomShipPlacement(this.player1);
      bob.randomShipPlacement(this.player2);
      bob.showBoard(references.board1, this.player1, "1");
      bob.showBoard(references.board2, this.player2, "2");
    });
  }
  hitBoard(player, board, coordinate, boardRef) {
    console.log(this.turn);
    player.gameboard.receiveAttack(coordinate);
    this.clear(board);
    this.showBoard(board, player, boardRef);
  }
  randomShipPlacement(player) {
    let shipPlacementArr = [[], [], [], [], []];
    let collection = [];
    for (let i = 0; i < 4; i++) {
      let x = this.getRandomInt(6);
      let y = this.getRandomInt(9);
      while (collection.includes(x, y, x + i)) {
        x = this.getRandomInt(6);
        y = this.getRandomInt(9);
      }
      collection.push(x);
      collection.push(y);
      collection.push(x + i);
      shipPlacementArr[i] = [
        [x, y],
        [x + i, y],
      ];
      player.gameboard.place([x, y], [x + i, y]);
    }

    return shipPlacementArr;
  }
  isEven(turnNum) {
    return turnNum % 2 == 0;
  }

  clear(board) {
    console.log("clear");
    board.innerHTML = "";
  }
  checkDefeat(player) {
    return player.gameboard.defeat;
  }
  getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }
  computerPlayer() {
    let all = references.board1.children;
    let num = this.getRandomInt(all.length - 1);
    let atkNode = all[num];
    while (
      (!atkNode.hasAttribute("miss") && !atkNode.hasAttribute("hitted")) ==
      false
    ) {
      num = this.getRandomInt(all.length - 1);
      atkNode = all[num];
    }
    if (!atkNode.hasAttribute("miss") && !atkNode.hasAttribute("hitted")) {
      return atkNode.getAttribute("coordinates");
    }
  }
  determineBoard() {
    let player1Turn = true;
    let player2Turn = false;
    document.addEventListener("click", (e) => {
      let onBoard = e.target.hasAttribute("coordinates");
      if (onBoard) {
        if (player1Turn) {
          references.board1.style.cssText = "filter: brightness(83%);";
          if (
            e.target.getAttribute("board") == "2" &&
            !e.target.hasAttribute("miss") &&
            !e.target.hasAttribute("hitted")
          ) {
            let temp = [];
            let coord = e.target.getAttribute("coordinates");
            temp.push(+coord.at(0));
            temp.push(+coord.at(2));
            this.hitBoard(this.player2, references.board2, temp, "2");
            if (this.checkDefeat(this.player2)) {
              this.num1 = +references.score1.textContent;
              references.score1.textContent = ++this.num1;
              references.resetBtn.click();
              alert("Player 1 won");
              return;
            }
            player2Turn = true;
            player1Turn = false;
            references.board1.style.cssText = "filter: brightness(100%);";
            references.board2.style.cssText = "filter: brightness(83%);";
          }
        }
        if (player2Turn) {
          references.board2.style.cssText = "filter: brightness(83%);";
          let temp = [];
          let coord = this.computerPlayer();
          temp.push(+coord.at(0));
          temp.push(+coord.at(2));
          this.hitBoard(this.player1, references.board1, temp, "1");
          if (this.checkDefeat(this.player1)) {
            this.num2 = +references.score2.textContent;
            references.score2.textContent = ++this.num2;
            references.resetBtn.click();
            alert("Player 2 won");
            return;
          }
          player2Turn = false;
          player1Turn = true;
          references.board2.style.cssText = "filter: brightness(100%);";
          references.board1.style.cssText = "filter: brightness(83%);";
        }
      }
    });
  }
}
let bob = new UI();
bob.resetListener();
bob.randomShipPlacement(bob.player1);
bob.randomShipPlacement(bob.player2);
bob.showBoard(references.board1, bob.player1, "1");
bob.showBoard(references.board2, bob.player2, "2");
bob.determineBoard();
bob.computerPlayer();
