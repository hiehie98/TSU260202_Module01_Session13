let str = prompt('Mời nhập vào 1 dãy số');

let arr = str.split('');

let max = +arr[0];

for (let value of arr) {
    if(+value > max) {
        max = +value;
    }
}

alert(`Số lớn nhất trong dãy số bạn vừa nhập là ${max}`);
