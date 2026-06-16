function generateKeys(key) {

    let steps = [];

    // P10

    let p10 = permute(key, P10);

    steps.push("P10 = " + p10);

    // Split

    let left = p10.substring(0, 5);
    let right = p10.substring(5);

    steps.push("L = " + left);
    steps.push("R = " + right);

    // LS-1

    let leftLS1 = leftShift(left, 1);
    let rightLS1 = leftShift(right, 1);

    steps.push("LS-1 L = " + leftLS1);
    steps.push("LS-1 R = " + rightLS1);

    // K1

    let k1 = permute(leftLS1 + rightLS1, P8);

    steps.push("K1 = " + k1);

    // LS-2

    let leftLS2 = leftShift(leftLS1, 2);
    let rightLS2 = leftShift(rightLS1, 2);

    steps.push("LS-2 L = " + leftLS2);
    steps.push("LS-2 R = " + rightLS2);

    // K2

    let k2 = permute(leftLS2 + rightLS2, P8);

    steps.push("K2 = " + k2);

    return {
        k1,
        k2,
        steps
    };
}