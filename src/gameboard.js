import {Ship} from "./ship.js";
export class Gameboard{
    constructor(){
         this.ships=[];
         this.missedShots=[];
         this.hitsGameboard=[];
         this.defeat=false;
    }
    place(pair1,pair2){
        this.ships.push(new Ship(pair1,pair2));
    }
    receiveAttack(pair){
        let fired=false;
        this.ships.forEach(ship => {
            if(JSON.stringify(ship.coordinates).includes(JSON.stringify(pair))){
                ship.hitsArr.push(pair); // maybe remove one or the other hit storage
                this.hitsGameboard.push(pair);
                fired=true;
                ship.hit();
                this.isDefeated();
                return;
            }
        }
    );
       if(fired == false){
         this.missedShots.push(pair)
         return fired;
       }
       return true
    }
    isDefeated(){
        let state=[];
        this.ships.forEach(ship => {
           state.push(ship.Sunken);
        });
        if(!(state.includes(false))){
            this.defeat=true
        }
        // could be done by checking isSunken on all ships
        /*
        let allShipCoord=[];
          this.ships.forEach(ship => {
           allShipCoord= allShipCoord.concat(ship.coordinates);
        });
        if(JSON.stringify(allShipCoord)== JSON.stringify(this.hitsGameboard)){
            this.defeat=true;
        }*/
    }

}