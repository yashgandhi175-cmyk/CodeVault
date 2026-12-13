function printZigZag(n) {
    let cols = (n * 4) - 3;

    for (let i = 1; i <= n; i++) {
        let line = '';
        for (let j = 1; j <= cols; j++) {
            if (i + j === n + 1 || j - i === n - 1 || i + j === (3 * n) - 1 || j - i === (3 * n) - 3) {
                line += "*";
            } else {
                line += " ";
            }
        }
        console.log(line);
    }
}

printZigZag(5);