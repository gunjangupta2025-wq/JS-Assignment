function q2_n() {
    n = Number(prompt("Enter n: "));
}
function q2_seed() {
    seed = Number(prompt("Enter seed: "));
}
function answer2() {
    var i;

    for (i = 0; i < 3; i++) {
        if (n % 2 == 0) {
            n = n / 2 + seed;
        }
        else {
            n = n * 3 - seed;
        }
    }
    var s = n.toString();
    var mid = Number(s[1]);

    if (n >= 100 && n <= 999 && mid == seed) {
        alert("YES, " + n);
    }
    else {
        alert("NO, " + n);
    }
}