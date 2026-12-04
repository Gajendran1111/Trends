class Stddetails {
    readonly sName : string;
    sID : number;
    sClass ?: string;
    constructor(readonly StdName : string,StdID : number ,StdClass ?: string){
        this.sName = StdName;
        this.sID = StdID;
        this.sClass = StdClass;
    }

    StdData():void{
        console.log(`The Name of the student is ${this.sName} \nThe Student id is ${this.sID} \nThe Student Studing in ${this.sClass} standard`);
        
    }
}
const stdresult = new Stddetails("Pathi",112)
// stdresult.sName = "lokesh"
stdresult.StdData()
