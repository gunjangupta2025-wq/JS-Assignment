function q3_n() {
    n = Number(prompt("Enter n: "));
}
function q3_k() {
    k = Number(prompt("Enter k: "));
}

function answer3() {
    var x, ans = -1, end;

    for (x = 0; x <= 100000; x++) {
        end = n + x;

        if (end % k == 0) {
            strNum = end.toString();
            reversedStr = strNum.split('').reverse().join('');

            if (strNum == reversedStr) {
                ans = x;
                break;
            }
        }
    }
    if (ans != -1) {
        alert("The smallest x is: " + ans);
    }
    else {
        alert("-1");
    }

}