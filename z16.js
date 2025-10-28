Array.prototype.sum = function() {
    let sum = 0;
    for (let i = 0; i < this.length; i++) {
        sum += this[i]
    }
    return sum
}

Array.prototype.square = function() {
    let arr = new Array();
    for (let el of this) {
        arr.push(Math.pow(el, 2))
    }
    return arr
}

Array.prototype.cube = function() {
    let arr = new Array();
    for (let el of this) {
        arr.push(Math.pow(el, 3))
    }
    return arr
}

Array.prototype.avarage = function() {
    if (this.length === 0) {
        return NaN
    }
    let avg = 0;
    for (let el of this) {
        avg += el
    }
    return avg / this.length
}

Array.prototype.even = function() {
    let arr = new Array();
    for (let el of this) {
        if (el % 2 === 0) {
            arr.push(el)
        }
    }
    return arr
}

Array.prototype.odd = function() {
    let arr = new Array();
    for (let el of this) {
        if (el % 2 !== 0) {
            arr.push(el)
        }
    }
    return arr
}