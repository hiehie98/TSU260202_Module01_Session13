let arr = [];

for (let i = 0; i < 20; i++) {
    arr[i] = Math.floor(Math.random() * 10 );
}

console.log(arr);

let k = +prompt('Mời nhập vào 1 số bất kỳ');

let i = 0;

for (let value of arr){
    if(k == value) {
        i++;
    }
}

alert(`số ${k} xuất hiện ${i} lần`)