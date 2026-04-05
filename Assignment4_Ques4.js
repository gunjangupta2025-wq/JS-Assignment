function ques_base() {
    base = Number(prompt("Enter base: "));
}
function ques_distance() {
    distance = Number(prompt("Enter distance: "));
}
function ques_minutes_late() {
    minutes_late = Number(prompt("Enter minutes_late: "));
}
function ques_seed() {
    seed = Number(prompt("Enter seed: "));
}
function answer4() {
    var fare = base + (7 * distance);

    if (minutes_late > 15) {
        fare = fare + 20;
    }
    if (distance > 10) {
        fare = fare + 0.1 * fare;
    }

    if (seed % 2 != 0) {
        fare = fare - seed;
    }
    else {
        fare = fare + seed;
    }

    fare = Math.ceil(fare / 5) * 5;

    alert(fare);
}