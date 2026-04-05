function q1_L() {
    l = Number(prompt("Enter l: "));
}
function q1_R() {
    r = Number(prompt("Enter r: "));
}
function q1_K() {
    k = Number(prompt("Enter k: "));
}
function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
function answer1() {
    var x, sum, char, count = 0;
    var ans = [];
    for (x = l; x <= r; x++) {
        sum = 0;
        if (x % k == 0) {
            str_x = x.toString();

            if (!str_x.includes('0')) {
                for (char of str_x) {
                    sum = sum + Number(char);
                }

                if (isPrime(sum)) {
                    ans.push(x);
                    count++;
                }
            }
        }
    }
    if (ans.length > 0) {
        alert("Answer = " + count);
    } else {
        alert("No such number x exists in the range.");
    }
}