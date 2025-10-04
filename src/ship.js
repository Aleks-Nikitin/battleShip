export class Ship{
    constructor(pair1,pair2){
        this.coordinates =this.getCoordinateArr(pair1,pair2);
        this.length = this.coordinates.length;
        this.hitsArr=[];
        this.hits = null;
        this.Sunken =false;
    }
    getCoordinateArr(pair1,pair2){
        let arr =[];
        if(pair1[0] == pair2[0]){
            let xAxis = pair1[0];
            for (let i = pair1[1]; i <= pair2[1]; i++) {
                arr.push([xAxis,i])
            }
        }else{
            let yAxis = pair1[1];
            for (let i = pair1[0]; i <= pair2[0]; i++) {
                arr.push([i,yAxis]);
            }
        }
        return arr;
    }
    hit(){
        this.hits++
        this.isSunk();
        return this.hits;
    }
    isSunk(){
        if(this.hits == this.length) this.Sunken=true
        return this.Sunken;
    }
}