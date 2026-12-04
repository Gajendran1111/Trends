class EmpDetaild {
    name : string ;
    num : number;
    place : string;
    constructor (EmpName : string , EmpNum : number , EmpPlace : string){
        this.name = EmpName;
        this.num = EmpNum;
        this.place = EmpPlace;
    }

    Empresult():void{
        console.log("The name of the employee is ",this.name);
        console.log("The employee number is ",this.num);
        console.log("The employee comes from ",this.place );
    }

}
const empfinal = new EmpDetaild("Balaji",96385274,"chennai");
empfinal.Empresult()