export class Ship{
    constructor(length,hits=0){
        this.length = length;
        this.hits = hits;
        this.Sunken =false;
    }
    hit(){
        this.hits++
        return this.hits;
    }
    isSunk(){
        if(this.hits == this.length) this.Sunken=true
        return this.Sunken;
    }
}