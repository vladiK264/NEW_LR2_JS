function expandedForm(num) {
    let str = num.toString();
    let terms = [];
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== '0') {
            let term = str[i] + '0'.repeat(str.length - i - 1);
            terms.push(term);
        }
    }
    return terms.join(' + ');
}