var cards = ["46782346", "45781218", "79874568", "12157845", "36151845", "41250895", "41201961"];

function isItVisa(value) {
    return value.charAt(0) === '4';
}

var visaCards = cards.filter(isItVisa);

alert( " Карт VISA " + visaCards.length + " из " + cards.length );