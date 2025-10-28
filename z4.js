const findMissing = (list) => {
    const n = list.length;
    const totalDiff = list[n - 1] - list[0];
    const commonDiff = totalDiff / n;
    
    if (commonDiff === 0) {
        return list[0];
    }
    
    for (let i = 0; i < n - 1; i++) {
        const currentDiff = list[i + 1] - list[i];
        if (currentDiff !== commonDiff) {
            return list[i] + commonDiff;
        }
    }
    
    return null;
};