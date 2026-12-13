function printDiamond(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
    for(let i=n-1;i>=1;i--){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}
printDiamond(5)