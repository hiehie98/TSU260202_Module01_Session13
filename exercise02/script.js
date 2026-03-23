let array = [];

for (let i = 1; i <= 10 ; i++) {
    array.push(Math.floor(Math.random() * 100));
}
console.log(array);

let number = prompt("Mời bạn nhập số bất kỳ");

for (let index in array) {
    if (number === array[index]) {
        alert("Bingo");
        break;
    } else {
        alert("Chúc bạn may mắn lần sau!");
        break;
    }
}