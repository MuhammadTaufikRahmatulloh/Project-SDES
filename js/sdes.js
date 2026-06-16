// ======================
// TABEL PERMUTASI S-DES
// ======================

const P10 = [3, 5, 2, 7, 4, 10, 1, 9, 8, 6];
const P8 = [6, 3, 7, 4, 8, 5, 10, 9];

const IP = [2, 6, 3, 1, 4, 8, 5, 7];
const IP_INV = [4, 1, 3, 5, 7, 2, 8, 6];

const EP = [4, 1, 2, 3, 2, 3, 4, 1];

const P4 = [2, 4, 3, 1];


// ======================
// PERMUTASI
// ======================

function permute(bits, table) {

    let result = "";

    for (let i = 0; i < table.length; i++) {
        result += bits[table[i] - 1];
    }

    return result;
}


// ======================
// LEFT SHIFT
// ======================

function leftShift(bits, shift) {

    return bits.slice(shift) + bits.slice(0, shift);

}

function xor(bits1, bits2) {

    let result = "";

    for(let i = 0; i < bits1.length; i++) {

        if(bits1[i] === bits2[i]) {
            result += "0";
        } else {
            result += "1";
        }

    }

    return result;
}

const S0 = [
    [1,0,3,2],
    [3,2,1,0],
    [0,2,1,3],
    [3,1,3,2]
];

const S1 = [
    [0,1,2,3],
    [2,0,1,3],
    [3,0,1,0],
    [2,1,0,3]
];

function decimalToBinary(num) {

    return num.toString(2).padStart(2,"0");

}

function sBoxLookup(bits, sbox) {

    let row =
        parseInt(bits[0] + bits[3], 2);

    let col =
        parseInt(bits[1] + bits[2], 2);

    let value =
        sbox[row][col];

    return decimalToBinary(value);

}

function expansionPermutation(bits) {

    return permute(bits, EP);

}

function p4(bits) {

    return permute(bits, P4);

}

function swap(bits) {

    let left = bits.substring(0,4);
    let right = bits.substring(4);

    return right + left;
}

function fk(bits, key) {

    let left = bits.substring(0,4);
    let right = bits.substring(4);

    // EP

    let ep = expansionPermutation(right);

    // XOR dengan key

    let xorResult = xor(ep, key);

    // Split

    let leftXor = xorResult.substring(0,4);
    let rightXor = xorResult.substring(4);

    // SBOX

    let s0Result = sBoxLookup(leftXor, S0);
    let s1Result = sBoxLookup(rightXor, S1);

    let sboxOutput = s0Result + s1Result;

    // P4

    let p4Result = p4(sboxOutput);

    // XOR dengan left

    let leftResult = xor(left, p4Result);

    return leftResult + right;
}