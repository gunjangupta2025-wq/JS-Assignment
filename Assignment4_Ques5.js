function q5_N() {
    n = Number(prompt("Enter N: "));
}

function q5_seed() {
    seed = Number(prompt("Enter seed: "));
}
function answer5() {
    var m = 0, sum = 0;

    while (sum < n) {
        m++;

        if (m % (seed + 2) !== 0) {
            sum = sum + m;
        }
    }

    alert("Sum: " + sum);
}