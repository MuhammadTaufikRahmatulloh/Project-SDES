function decrypt(ciphertext, key) {

    let keys = generateKeys(key);

    // IP

    let ip = permute(ciphertext, IP);

    // FK dengan K2

    let round1 = fk(ip, keys.k2);

    // SW

    let swapped = swap(round1);

    // FK dengan K1

    let round2 = fk(swapped, keys.k1);

    // IP INV

    let plaintext = permute(round2, IP_INV);

    return plaintext;
}