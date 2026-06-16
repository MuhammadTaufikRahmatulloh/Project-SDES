function encrypt(plaintext, key) {

    let keys = generateKeys(key);

    // IP
    let ip = permute(plaintext, IP);

    // FK dengan K1
    let round1 = fk(ip, keys.k1);

    // SW
    let swapped = swap(round1);

    // FK dengan K2
    let round2 = fk(swapped, keys.k2);

    // IP INV
    let cipher = permute(round2, IP_INV);

    return cipher;
}