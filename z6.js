function toWeirdCase(str) {
    let result = '';
    let counter = 0;
    
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (char === ' ') {
            result += ' ';
            counter = 0;
        } else {
            if (counter % 2 === 0) {
                result += char.toUpperCase();
            } else {
                result += char.toLowerCase();
            }
            counter++;
        }
    }
    
    return result;
}