let arr = [];

for (let i = 0 ; i < 20; i++){
    arr[i] = Math.floor(Math.random()*10);
}

console.log(arr);

let total1 = 0;
let total2 = 0;

for (let value of arr) {
    if(value % 2 === 0){
        total1 = total1 + value;
    } else {
        total2 = total2 + value
    }
}

alert(`tổng các số chẵn là: ${total1}`);
alert(`tổng các số lẻ là: ${total2}`);
