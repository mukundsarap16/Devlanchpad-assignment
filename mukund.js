let num = [2, 3, 4, 5, 6, 7];

for (let i = 0; i < num.length; i++) {
    let prime = true;

    for (let j = 2; j < num[i]; j++) {
        if (num[i] % j === 0) {
            prime = false;
            break;
        }
    }

    if (num[i] > 1 && prime) {
        console.log(num[i]);
    }
}