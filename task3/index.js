var typeCard = prompt ("Введите ваш тип карты: ");
var benz = prompt ("Введите кол-во бензина: ");
benz = Number(benz)
var Point = 0

if(typeCard === "SILVER") {
    for(var i = 1;i <= benz;i++) {
        Point = Point + 0.5
    }
    console.log(Point)
}

else if(typeCard === "GOLD") {
    for(var i = 1;i <= benz;i++) {
        Point = Point + 0.75
    }
    console.log(Point)
}

else if(typeCard === "PLATINUM") {
    for(var i = 1;i <= benz;i++) {
        Point = Point + 1
    }
    console.log(Point)
}