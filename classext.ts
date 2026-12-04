class parents {
    cash():any{
        console.log("80Lakhs");  
    }
    gold():void{
        console.log("1kg");  
    }
    land():void{
        console.log("6acers");
    }
}
class childs extends parents{
    car():void{
        console.log("BMW");
    }
    cash(): void {
        console.log("60laksh");
    }
    gold(): void {
        console.log("1kg");
    }
    land():void{
        console.log("6acers");
    }
}
const assert = new childs();
assert.car()
assert.cash();
assert.gold();
assert.land()