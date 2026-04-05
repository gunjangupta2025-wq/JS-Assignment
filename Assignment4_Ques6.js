function a() {
    qa = Number(prompt("Enter a(number of correct answers): "));
}
function b() {
    qb = Number(prompt("Enter b(number of partially correct answers): "));
}
function c() {
    qc = Number(prompt("Enter c(number of wrong answers): "));
}

function answer6() {

    var score = 3 * qa + qb - 2 * qc;

    if (score < 0) {
        score = 0;
    }
    else if (a + b + c > 50) {
        score = score - 10;
    }

    if (score >= 60) {
        alert(score + ", PASS");
    }
    else {
        alert(score + ", FAIL");
    }
}