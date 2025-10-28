function bingo(ticket, win){
    let miniWin = 0
    for (let el of ticket) {
        for (let char of el[0]) {
            if (char === String.fromCharCode(el[1])) {
                miniWin++
                break
            }
        }
    }
    return miniWin >= win ? "Winner!" : "Loser!"
}