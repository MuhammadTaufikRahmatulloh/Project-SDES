function processData() {

    let text =
        document.getElementById("textInput").value;

    let key =
        document.getElementById("keyInput").value;

    let mode =
        document.getElementById("mode").value;

    if(!/^[01]{8}$/.test(text)) {

        alert("Input harus 8 bit dan hanya berisi 0 atau 1");

        return;
    }

    if(!/^[01]{10}$/.test(key)) {

        alert("Key harus 10 bit dan hanya berisi 0 atau 1");

        return;
    }

    let result;

    if(mode === "encrypt") {

        result = encrypt(text, key);

        document.getElementById("result").innerHTML =
            "Ciphertext : " + result;

    } else {

        result = decrypt(text, key);

        document.getElementById("result").innerHTML =
            "Plaintext : " + result;
    }

    let keys = generateKeys(key);

    document.getElementById("steps").innerHTML =
        `
        <b>Key Generation</b><br>
        ${keys.steps.join("<br>")}
        `;
}

function resetForm() {

    document.getElementById("textInput").value = "";
    document.getElementById("keyInput").value = "";

    document.getElementById("result").innerHTML = "";
    document.getElementById("steps").innerHTML = "";
}

function toggleSteps() {

    let steps =
        document.getElementById("steps");

    if (steps.style.display === "none" || steps.style.display === "") {

        steps.style.display = "block";

    } else {

        steps.style.display = "none";

    }
}