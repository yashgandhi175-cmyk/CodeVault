function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let line = ""
        for (let k = 1; k <= n - i; k++) {
            line += " "
        }
        for (let j = 1; j <= i; j++) {
            line += i + " "
        }
        console.log(line)
    }
}
printNumberPyramid(4)
